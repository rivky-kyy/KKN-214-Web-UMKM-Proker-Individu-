import { loadEnvFiles } from "./load-env";
import { GoogleSheetsStore } from "../src/db/google-sheets-store";
import { validateDatabase } from "../src/db/validate-database";

loadEnvFiles();

async function main() {
  const report = await validateDatabase(new GoogleSheetsStore());
  console.table(report.counts);
  report.warnings.forEach((warning) => console.warn(`PERINGATAN: ${warning}`));
  if (!report.valid) {
    report.errors.forEach((error) => console.error(`ERROR: ${error}`));
    process.exitCode = 1;
    return;
  }
  console.log("Struktur, tipe data, ID unik, JSON, dan relasi antar-tab valid.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
