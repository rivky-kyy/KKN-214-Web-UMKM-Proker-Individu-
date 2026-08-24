/**
 * Audit integrasi tanpa SQL. Jalankan dengan DATABASE_PROVIDER=memory untuk
 * pemeriksaan lokal atau gunakan `npm run sheets:check` untuk spreadsheet asli.
 */
import seedData from "../spreadsheet/seed-data.json";
import { MemoryStore, type SeedData } from "../src/db/memory-store";
import { validateDatabase } from "../src/db/validate-database";

async function main() {
  const report = await validateDatabase(
    new MemoryStore(seedData as unknown as SeedData)
  );
  console.table(report.counts);
  report.warnings.forEach((warning) => console.warn(`PERINGATAN: ${warning}`));
  if (!report.valid) {
    report.errors.forEach((error) => console.error(`GAGAL: ${error}`));
    process.exitCode = 1;
    return;
  }
  console.log("LULUS: struktur data, relasi, ID unik, dan snapshot JSON valid.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
