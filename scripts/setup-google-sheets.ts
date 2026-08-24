import { loadEnvFiles } from "./load-env";
import fs from "node:fs/promises";
import path from "node:path";
import { GoogleSheetsStore } from "../src/db/google-sheets-store";
import { TABLE_NAMES, type TableName, type TableRowMap } from "../src/db/schema";
import { validateDatabase } from "../src/db/validate-database";

loadEnvFiles();

function argumentValue(prefix: string): string | undefined {
  return process.argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
}

async function main() {
  const shouldSeed = process.argv.includes("--seed");
  const force = process.argv.includes("--force");
  const seedFile = path.resolve(
    argumentValue("--file=") || "spreadsheet/seed-data.json"
  );
  const store = new GoogleSheetsStore();

  console.log("Menyiapkan struktur tab Google Sheets...");
  await store.ensureStructure({ forceHeaders: force });

  if (shouldSeed) {
    const existingCounts = await Promise.all(
      TABLE_NAMES.map(async (table) => (await store.list(table, { fresh: true })).length)
    );
    if (!force && existingCounts.some((count) => count > 0)) {
      throw new Error(
        "Spreadsheet sudah berisi data. Gunakan --force hanya jika cadangan sudah dibuat dan data memang boleh ditimpa."
      );
    }

    const seed = JSON.parse(await fs.readFile(seedFile, "utf8")) as Partial<{
      [K in TableName]: Partial<TableRowMap[K]>[];
    }>;
    for (const table of TABLE_NAMES) {
      await store.replaceAll(table, (seed[table] || []) as never[]);
      console.log(`- ${table}: ${(seed[table] || []).length} baris`);
    }
  }

  const report = await validateDatabase(store);
  if (!report.valid) {
    throw new Error(`Validasi gagal:\n${report.errors.map((item) => `- ${item}`).join("\n")}`);
  }
  report.warnings.forEach((warning) => console.warn(`PERINGATAN: ${warning}`));
  console.log("Google Sheets siap digunakan oleh website.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
