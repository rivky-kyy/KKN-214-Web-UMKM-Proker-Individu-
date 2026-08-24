import {
  TABLE_NAMES,
  type TableName,
  type TableRowMap,
  prepareNewRow,
} from "./schema";
import {
  assertUniqueRows,
  cloneRow,
  type DataStore,
  type ReadOptions,
} from "./store";

export type SeedData = Partial<{ [K in TableName]: Partial<TableRowMap[K]>[] }>;

/**
 * Penyimpanan memori hanya untuk test/build lokal. Produksi tetap memakai
 * Google Sheets. Implementasi ini menjaga pengujian tidak membutuhkan akun
 * Google atau koneksi jaringan.
 */
export class MemoryStore implements DataStore {
  private readonly data = new Map<TableName, unknown[]>();

  constructor(seed: SeedData = {}) {
    for (const table of TABLE_NAMES) {
      const rows = (seed[table] || []).map((row) => prepareNewRow(table, row as never));
      assertUniqueRows(table, rows as never);
      this.data.set(table, rows);
    }
  }

  async list<K extends TableName>(table: K, _options?: ReadOptions): Promise<TableRowMap[K][]> {
    return (this.data.get(table) || []).map((row) => cloneRow(row as TableRowMap[K]));
  }

  async insert<K extends TableName>(table: K, row: Partial<TableRowMap[K]>): Promise<TableRowMap[K]> {
    const [inserted] = await this.insertMany(table, [row]);
    return inserted;
  }

  async insertMany<K extends TableName>(
    table: K,
    rows: Partial<TableRowMap[K]>[]
  ): Promise<TableRowMap[K][]> {
    const current = await this.list(table);
    const prepared = rows.map((row) => prepareNewRow(table, row));
    assertUniqueRows(table, [...current, ...prepared]);
    this.data.set(table, [...current, ...prepared].map(cloneRow));
    return prepared.map(cloneRow);
  }

  async updateById<K extends TableName>(
    table: K,
    id: string,
    patch: Partial<TableRowMap[K]>
  ): Promise<TableRowMap[K] | null> {
    const current = await this.list(table);
    const index = current.findIndex((row) => row.id === id);
    if (index < 0) return null;
    const updated = prepareNewRow(table, { ...current[index], ...patch });
    const next = [...current];
    next[index] = updated;
    assertUniqueRows(table, next);
    this.data.set(table, next.map(cloneRow));
    return cloneRow(updated);
  }

  async replaceAll<K extends TableName>(
    table: K,
    rows: Partial<TableRowMap[K]>[]
  ): Promise<void> {
    const prepared = rows.map((row) => prepareNewRow(table, row));
    assertUniqueRows(table, prepared);
    this.data.set(table, prepared.map(cloneRow));
  }

  invalidate(_table?: TableName): void {
    // Tidak ada cache pada provider memori.
  }
}
