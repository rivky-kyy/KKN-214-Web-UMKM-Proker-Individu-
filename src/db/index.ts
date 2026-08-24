import { GoogleSheetsStore } from "./google-sheets-store";
import { MemoryStore } from "./memory-store";
import type { DataStore, ReadOptions } from "./store";
import type { TableName, TableRowMap } from "./schema";

let store: DataStore | null = null;

export function getDataStore(): DataStore {
  if (store) return store;
  const provider = (process.env.DATABASE_PROVIDER || "google-sheets").toLowerCase();
  store =
    provider === "memory"
      ? new MemoryStore()
      : new GoogleSheetsStore();
  return store;
}

export function setDataStoreForTests(nextStore: DataStore | null): void {
  store = nextStore;
}

export function readRows<K extends TableName>(table: K, options?: ReadOptions) {
  return getDataStore().list(table, options);
}

export async function findRowById<K extends TableName>(table: K, id: string) {
  const rows = await readRows(table);
  return rows.find((row) => row.id === id) || null;
}

export function insertRow<K extends TableName>(
  table: K,
  row: Partial<TableRowMap[K]>
) {
  return getDataStore().insert(table, row);
}

export function insertRows<K extends TableName>(
  table: K,
  rows: Partial<TableRowMap[K]>[]
) {
  return getDataStore().insertMany(table, rows);
}

export function updateRowById<K extends TableName>(
  table: K,
  id: string,
  patch: Partial<TableRowMap[K]>
) {
  return getDataStore().updateById(table, id, patch);
}

export function replaceAllRows<K extends TableName>(
  table: K,
  rows: Partial<TableRowMap[K]>[]
) {
  return getDataStore().replaceAll(table, rows);
}

export * from "./schema";
export * from "./store";
