import {
  TABLE_DEFINITIONS,
  type TableName,
  type TableRowMap,
} from "./schema";

export interface ReadOptions {
  fresh?: boolean;
}

export interface DataStore {
  list<K extends TableName>(table: K, options?: ReadOptions): Promise<TableRowMap[K][]>;
  insert<K extends TableName>(table: K, row: Partial<TableRowMap[K]>): Promise<TableRowMap[K]>;
  insertMany<K extends TableName>(table: K, rows: Partial<TableRowMap[K]>[]): Promise<TableRowMap[K][]>;
  updateById<K extends TableName>(
    table: K,
    id: string,
    patch: Partial<TableRowMap[K]>
  ): Promise<TableRowMap[K] | null>;
  replaceAll<K extends TableName>(table: K, rows: Partial<TableRowMap[K]>[]): Promise<void>;
  invalidate(table?: TableName): void;
}

function isBlank(value: unknown): boolean {
  return value === undefined || value === null || value === "";
}

function signature(row: Record<string, unknown>, keys: readonly string[]): string | null {
  const values = keys.map((key) => row[key]);
  if (values.some(isBlank)) return null;
  return values.map((value) => String(value).trim().toLowerCase()).join("\u001f");
}

export function assertUniqueRows<K extends TableName>(
  table: K,
  rows: readonly TableRowMap[K][]
): void {
  const definition = TABLE_DEFINITIONS[table];
  for (const uniqueKeys of definition.uniqueBy) {
    const seen = new Map<string, number>();
    rows.forEach((row, index) => {
      const key = signature(
        row as unknown as Record<string, unknown>,
        uniqueKeys as readonly string[]
      );
      if (key === null) return;
      const previous = seen.get(key);
      if (previous !== undefined) {
        const headers = uniqueKeys
          .map((columnKey) => definition.columns.find((column) => column.key === columnKey)?.header || columnKey)
          .join(", ");
        throw new Error(
          `Data ganda pada ${definition.sheetName} untuk kolom ${headers} (baris data ${previous + 2} dan ${index + 2}).`
        );
      }
      seen.set(key, index);
    });
  }
}

export function cloneRow<Row>(row: Row): Row {
  const clone: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(row as Record<string, unknown>)) {
    clone[key] = value instanceof Date ? new Date(value.getTime()) : value;
  }
  return clone as Row;
}
