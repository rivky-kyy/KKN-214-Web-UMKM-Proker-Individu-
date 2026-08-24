import { SignJWT, importPKCS8 } from "jose";
import {
  TABLE_DEFINITIONS,
  TABLE_NAMES,
  decodeSheetRow,
  encodeSheetRow,
  headersFor,
  prepareNewRow,
  type TableDefinition,
  type TableName,
  type TableRowMap,
} from "./schema";
import { assertUniqueRows, cloneRow, type DataStore, type ReadOptions } from "./store";

export interface GoogleSheetsConfig {
  spreadsheetId: string;
  serviceAccountEmail: string;
  privateKey: string;
  cacheTtlMs: number;
}

interface CacheEntry {
  expiresAt: number;
  rows: unknown[];
}

interface SheetProperties {
  sheetId: number;
  title: string;
}

type FetchLike = typeof fetch;

const SHEETS_API_BASE = "https://sheets.googleapis.com/v4/spreadsheets";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

function formatPrivateKey(raw: string): string {
  let key = raw.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1).trim();
  }
  return key.replace(/\\n/g, "\n").trim();
}

function readConfig(): GoogleSheetsConfig {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey =
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || process.env.GOOGLE_PRIVATE_KEY;

  if (!spreadsheetId || !serviceAccountEmail || !rawPrivateKey) {
    throw new Error(
      "Konfigurasi Google Sheets belum lengkap. Isi GOOGLE_SHEETS_SPREADSHEET_ID, " +
        "GOOGLE_SERVICE_ACCOUNT_EMAIL, dan GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY."
    );
  }

  const parsedCacheTtl = Number(process.env.GOOGLE_SHEETS_CACHE_TTL_MS || "15000");
  return {
    spreadsheetId,
    serviceAccountEmail,
    privateKey: formatPrivateKey(rawPrivateKey),
    cacheTtlMs: Number.isFinite(parsedCacheTtl) && parsedCacheTtl >= 0 ? parsedCacheTtl : 15000,
  };
}

function quoteSheetName(name: string): string {
  return `'${name.replace(/'/g, "''")}'`;
}

function columnLetter(index: number): string {
  let value = index + 1;
  let result = "";
  while (value > 0) {
    const remainder = (value - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    value = Math.floor((value - 1) / 26);
  }
  return result;
}

function sameHeaders(actual: readonly unknown[], expected: readonly string[]): boolean {
  const normalized = actual.map((value) => String(value ?? "").trim());
  while (normalized.length > 0 && normalized[normalized.length - 1] === "") {
    normalized.pop();
  }
  return (
    normalized.length === expected.length &&
    expected.every((header, index) => normalized[index] === header)
  );
}

export class GoogleSheetsStore implements DataStore {
  private readonly config: GoogleSheetsConfig;
  private readonly fetchImpl: FetchLike;
  private readonly cache = new Map<TableName, CacheEntry>();
  private accessToken: { value: string; expiresAt: number } | null = null;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(config: GoogleSheetsConfig = readConfig(), fetchImpl: FetchLike = fetch) {
    this.config = config;
    this.fetchImpl = fetchImpl;
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && this.accessToken.expiresAt > Date.now() + 60_000) {
      return this.accessToken.value;
    }

    const now = Math.floor(Date.now() / 1000);
    const key = await importPKCS8(this.config.privateKey, "RS256");
    const assertion = await new SignJWT({ scope: SHEETS_SCOPE })
      .setProtectedHeader({ alg: "RS256", typ: "JWT" })
      .setIssuer(this.config.serviceAccountEmail)
      .setAudience(TOKEN_URL)
      .setIssuedAt(now)
      .setExpirationTime(now + 3600)
      .sign(key);

    const response = await this.fetchImpl(TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
      cache: "no-store",
    });
    const payload = (await response.json()) as {
      access_token?: string;
      expires_in?: number;
      error_description?: string;
    };
    if (!response.ok || !payload.access_token) {
      throw new Error(
        `Autentikasi service account Google gagal: ${payload.error_description || response.statusText}`
      );
    }

    this.accessToken = {
      value: payload.access_token,
      expiresAt: Date.now() + (payload.expires_in || 3600) * 1000,
    };
    return payload.access_token;
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = await this.getAccessToken();
    const response = await this.fetchImpl(
      `${SHEETS_API_BASE}/${this.config.spreadsheetId}${path}`,
      {
        ...init,
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json",
          ...(init.headers || {}),
        },
        cache: "no-store",
      }
    );

    const text = await response.text();
    const payload = text ? JSON.parse(text) : {};
    if (!response.ok) {
      const apiMessage = payload?.error?.message || response.statusText;
      throw new Error(`Google Sheets API gagal (${response.status}): ${apiMessage}`);
    }
    return payload as T;
  }

  private enqueueWrite<T>(work: () => Promise<T>): Promise<T> {
    const result = this.writeQueue.then(work, work);
    this.writeQueue = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  }

  private async rawValues(sheetName: string): Promise<unknown[][]> {
    const range = encodeURIComponent(`${quoteSheetName(sheetName)}!A:ZZ`);
    const payload = await this.request<{ values?: unknown[][] }>(
      `/values/${range}?majorDimension=ROWS&valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER`
    );
    return payload.values || [];
  }

  async list<K extends TableName>(
    table: K,
    options: ReadOptions = {}
  ): Promise<TableRowMap[K][]> {
    const cached = this.cache.get(table);
    if (!options.fresh && cached && cached.expiresAt > Date.now()) {
      return (cached.rows as TableRowMap[K][]).map(cloneRow);
    }

    const definition = TABLE_DEFINITIONS[table];
    const values = await this.rawValues(definition.sheetName);
    const expectedHeaders = headersFor(table);
    if (!values[0] || !sameHeaders(values[0], expectedHeaders)) {
      throw new Error(
        `Header tab ${definition.sheetName} tidak sesuai. Jangan mengubah nama atau urutan kolom pada baris pertama.`
      );
    }

    const rows = values
      .slice(1)
      .map((row, index) => ({ row, rowNumber: index + 2 }))
      .filter(({ row }) =>
        row.some((value) => value !== "" && value !== null && value !== undefined)
      )
      .map(({ row, rowNumber }) => decodeSheetRow(table, row, rowNumber));
    assertUniqueRows(table, rows);
    this.cache.set(table, {
      expiresAt: Date.now() + this.config.cacheTtlMs,
      rows,
    });
    return rows.map(cloneRow);
  }

  async insert<K extends TableName>(
    table: K,
    row: Partial<TableRowMap[K]>
  ): Promise<TableRowMap[K]> {
    const [inserted] = await this.insertMany(table, [row]);
    return inserted;
  }

  async insertMany<K extends TableName>(
    table: K,
    rows: Partial<TableRowMap[K]>[]
  ): Promise<TableRowMap[K][]> {
    if (rows.length === 0) return [];
    return this.enqueueWrite(async () => {
      const prepared = rows.map((row) => prepareNewRow(table, row));
      const current = await this.list(table, { fresh: true });
      assertUniqueRows(table, [...current, ...prepared]);

      const definition = TABLE_DEFINITIONS[table];
      const lastColumn = columnLetter(definition.columns.length - 1);
      const range = encodeURIComponent(
        `${quoteSheetName(definition.sheetName)}!A:${lastColumn}`
      );
      await this.request(
        `/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
        {
          method: "POST",
          body: JSON.stringify({
            majorDimension: "ROWS",
            values: prepared.map((row) => encodeSheetRow(table, row)),
          }),
        }
      );
      this.invalidate(table);
      return prepared.map(cloneRow);
    });
  }

  async updateById<K extends TableName>(
    table: K,
    id: string,
    patch: Partial<TableRowMap[K]>
  ): Promise<TableRowMap[K] | null> {
    return this.enqueueWrite(async () => {
      const definition = TABLE_DEFINITIONS[table];
      const values = await this.rawValues(definition.sheetName);
      const expectedHeaders = headersFor(table);
      if (!values[0] || !sameHeaders(values[0], expectedHeaders)) {
        throw new Error(`Header tab ${definition.sheetName} tidak sesuai.`);
      }

      const rowsWithNumbers = values
        .slice(1)
        .map((row, index) => ({ raw: row, rowNumber: index + 2 }))
        .filter(({ raw }) =>
          raw.some((value) => value !== "" && value !== null && value !== undefined)
        )
        .map(({ raw, rowNumber }) => ({
          row: decodeSheetRow(table, raw, rowNumber),
          rowNumber,
        }));
      const target = rowsWithNumbers.find(({ row }) => row.id === id);
      if (!target) return null;

      const updated = prepareNewRow(table, { ...target.row, ...patch });
      const allRows = rowsWithNumbers.map(({ row }) =>
        row.id === id ? updated : row
      );
      assertUniqueRows(table, allRows);

      const lastColumn = columnLetter(definition.columns.length - 1);
      const range = encodeURIComponent(
        `${quoteSheetName(definition.sheetName)}!A${target.rowNumber}:${lastColumn}${target.rowNumber}`
      );
      await this.request(`/values/${range}?valueInputOption=RAW`, {
        method: "PUT",
        body: JSON.stringify({
          majorDimension: "ROWS",
          values: [encodeSheetRow(table, updated)],
        }),
      });
      this.invalidate(table);
      return cloneRow(updated);
    });
  }

  async replaceAll<K extends TableName>(
    table: K,
    rows: Partial<TableRowMap[K]>[]
  ): Promise<void> {
    return this.enqueueWrite(async () => {
      const prepared = rows.map((row) => prepareNewRow(table, row));
      assertUniqueRows(table, prepared);
      const definition = TABLE_DEFINITIONS[table];
      const lastColumn = columnLetter(definition.columns.length - 1);
      const dataRange = encodeURIComponent(
        `${quoteSheetName(definition.sheetName)}!A2:${lastColumn}`
      );
      await this.request(`/values/${dataRange}:clear`, {
        method: "POST",
        body: "{}",
      });
      if (prepared.length > 0) {
        const target = encodeURIComponent(
          `${quoteSheetName(definition.sheetName)}!A2:${lastColumn}${prepared.length + 1}`
        );
        await this.request(`/values/${target}?valueInputOption=RAW`, {
          method: "PUT",
          body: JSON.stringify({
            majorDimension: "ROWS",
            values: prepared.map((row) => encodeSheetRow(table, row)),
          }),
        });
      }
      this.invalidate(table);
    });
  }

  invalidate(table?: TableName): void {
    if (table) this.cache.delete(table);
    else this.cache.clear();
  }

  /** Membuat tab/header/validasi. Tidak menghapus baris data yang sudah ada. */
  async ensureStructure(options: { forceHeaders?: boolean } = {}): Promise<void> {
    const metadata = await this.request<{
      sheets?: { properties: SheetProperties }[];
    }>("?fields=sheets.properties(sheetId,title)");
    const existingTitles = new Set(
      (metadata.sheets || []).map((sheet) => sheet.properties.title)
    );
    const missing = TABLE_NAMES.filter(
      (table) => !existingTitles.has(TABLE_DEFINITIONS[table].sheetName)
    );

    if (missing.length > 0) {
      await this.request(":batchUpdate", {
        method: "POST",
        body: JSON.stringify({
          requests: missing.map((table) => ({
            addSheet: {
              properties: {
                title: TABLE_DEFINITIONS[table].sheetName,
                gridProperties: {
                  rowCount: 2000,
                  columnCount: Math.max(
                    26,
                    TABLE_DEFINITIONS[table].columns.length
                  ),
                },
              },
            },
          })),
        }),
      });
    }

    const refreshed = await this.request<{
      sheets?: { properties: SheetProperties }[];
    }>("?fields=sheets.properties(sheetId,title)");
    const sheets = new Map(
      (refreshed.sheets || []).map((sheet) => [
        sheet.properties.title,
        sheet.properties,
      ])
    );

    for (const table of TABLE_NAMES) {
      const definition = TABLE_DEFINITIONS[table];
      const current = await this.rawValues(definition.sheetName);
      const expected = headersFor(table);
      if (
        current[0] &&
        current[0].some((value) => value !== "") &&
        !sameHeaders(current[0], expected) &&
        !options.forceHeaders
      ) {
        throw new Error(
          `Header ${definition.sheetName} berbeda. Jalankan dengan --force hanya setelah membuat cadangan.`
        );
      }
      const lastColumn = columnLetter(definition.columns.length - 1);
      const headerRange = encodeURIComponent(
        `${quoteSheetName(definition.sheetName)}!A1:${lastColumn}1`
      );
      await this.request(`/values/${headerRange}?valueInputOption=RAW`, {
        method: "PUT",
        body: JSON.stringify({ values: [expected] }),
      });
    }

    const requests: unknown[] = [];
    for (const table of TABLE_NAMES) {
      const definition = TABLE_DEFINITIONS[table] as TableDefinition<
        TableRowMap[typeof table]
      >;
      const sheet = sheets.get(definition.sheetName);
      if (!sheet) throw new Error(`Tab ${definition.sheetName} tidak berhasil dibuat.`);

      requests.push(
        {
          updateSheetProperties: {
            properties: {
              sheetId: sheet.sheetId,
              gridProperties: { frozenRowCount: 1 },
            },
            fields: "gridProperties.frozenRowCount",
          },
        },
        {
          repeatCell: {
            range: {
              sheetId: sheet.sheetId,
              startRowIndex: 0,
              endRowIndex: 1,
              startColumnIndex: 0,
              endColumnIndex: definition.columns.length,
            },
            cell: {
              userEnteredFormat: {
                backgroundColor: {
                  red: 0.1098,
                  green: 0.3843,
                  blue: 0.2667,
                },
                textFormat: {
                  foregroundColor: { red: 1, green: 1, blue: 1 },
                  bold: true,
                },
                horizontalAlignment: "CENTER",
              },
            },
            fields:
              "userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)",
          },
        }
      );

      definition.columns.forEach((column, columnIndex) => {
        if (column.numberFormat) {
          requests.push({
            repeatCell: {
              range: {
                sheetId: sheet.sheetId,
                startRowIndex: 1,
                endRowIndex: 2000,
                startColumnIndex: columnIndex,
                endColumnIndex: columnIndex + 1,
              },
              cell: {
                userEnteredFormat: {
                  numberFormat: {
                    type: column.kind === "date" ? "DATE_TIME" : "NUMBER",
                    pattern: column.numberFormat,
                  },
                },
              },
              fields: "userEnteredFormat.numberFormat",
            },
          });
        }
        if (column.validationValues) {
          requests.push({
            setDataValidation: {
              range: {
                sheetId: sheet.sheetId,
                startRowIndex: 1,
                endRowIndex: 2000,
                startColumnIndex: columnIndex,
                endColumnIndex: columnIndex + 1,
              },
              rule: {
                condition: {
                  type: "ONE_OF_LIST",
                  values: column.validationValues.map((value) => ({
                    userEnteredValue: value,
                  })),
                },
                strict: true,
                showCustomUi: true,
              },
            },
          });
        }

        const width = [
          "description",
          "summary",
          "payload_snapshot",
          "reason",
          "message",
          "password_hash",
          "url",
          "image_url",
          "cover_image",
        ].includes(column.header)
          ? 280
          : column.header.endsWith("_at")
            ? 150
            : 130;
        requests.push({
          updateDimensionProperties: {
            range: {
              sheetId: sheet.sheetId,
              dimension: "COLUMNS",
              startIndex: columnIndex,
              endIndex: columnIndex + 1,
            },
            properties: { pixelSize: width },
            fields: "pixelSize",
          },
        });
      });
    }

    if (requests.length > 0) {
      await this.request(":batchUpdate", {
        method: "POST",
        body: JSON.stringify({ requests }),
      });
    }
    this.invalidate();
  }
}
