import { loadEnvFiles } from "./load-env";
import fs from "node:fs/promises";
import path from "node:path";
import { GoogleSheetsStore } from "../src/db/google-sheets-store";
import { TABLE_NAMES, type TableName, type TableRowMap } from "../src/db/schema";
import { validateDatabase } from "../src/db/validate-database";

loadEnvFiles();

// 5 Kategori Master Resmi yang Dipertahankan
const OFFICIAL_CATEGORIES = [
  {
    id: "cat-kuliner",
    name: "Kuliner & Makanan Olahan",
    slug: "kuliner-makanan-olahan",
    description: "Aneka jajanan tradisional, keripik, olahan pangan khas Temon Wetan.",
    icon: "Utensils",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "cat-minuman",
    name: "Minuman Herbal & Kopi",
    slug: "minuman-herbal-kopi",
    description: "Kopi racikan lokal, jamu herbal tradisional, minuman segar nira.",
    icon: "Coffee",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "cat-kriya",
    name: "Kerajinan Tangan & Kriya",
    slug: "kerajinan-kriya",
    description: "Anyaman bambu, cinderamata, kerajinan tangan warga desa.",
    icon: "Palette",
    sortOrder: 3,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "cat-fashion",
    name: "Fashion & Batik Desa",
    slug: "fashion-batik",
    description: "Kain batik tulis motif lokal, pakaian adat, aksesoris tenun.",
    icon: "Shirt",
    sortOrder: 4,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "cat-pertanian",
    name: "Pertanian & Hasil Bumi",
    slug: "pertanian-hasil-bumi",
    description: "Beras organik, sayuran segar, bibit tanaman, produk tani.",
    icon: "Leaf",
    sortOrder: 5,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function main() {
  const store = new GoogleSheetsStore();
  console.log("=== MEMULAI PROSES PEMBERSIHAN DATABASE UNTUK SERAH TERIMA ===");

  // 1. Cadangkan seluruh data saat ini ke file JSON
  console.log("\n1. Membuat file cadangan (backup) data lama...");
  const backupData: Partial<Record<TableName, unknown[]>> = {};
  for (const table of TABLE_NAMES) {
    backupData[table] = await store.list(table, { fresh: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupFile = path.resolve(`spreadsheet/backup-before-wipe-${timestamp}.json`);
  await fs.writeFile(backupFile, JSON.stringify(backupData, null, 2), "utf8");
  console.log(`✅ Cadangan berhasil disimpan di: ${backupFile}`);

  // 2. Pastikan struktur header tab Google Sheets utuh
  console.log("\n2. Memeriksa integritas header seluruh tab...");
  await store.ensureStructure({ forceHeaders: true });

  // 3. Bersihkan data di setiap tabel
  console.log("\n3. Mengosongkan data uji coba dan menyisakan kategori master...");
  for (const table of TABLE_NAMES) {
    if (table === "categories") {
      // Pertahankan 5 kategori master resmi
      await store.replaceAll(table, OFFICIAL_CATEGORIES as never[]);
      console.log(`- ${table}: 5 kategori master resmi dipertahankan.`);
    } else {
      // Kosongkan seluruh baris data
      await store.replaceAll(table, [] as never[]);
      console.log(`- ${table}: 0 baris (dibersihkan bersih).`);
    }
  }

  // Invalidate cache
  store.invalidate();

  // 4. Verifikasi status database
  console.log("\n4. Verifikasi hasil akhir database...");
  const report = await validateDatabase(store);
  console.table(report.counts);

  console.log("\n=== SELESAI: DATABASE 100% BERSIH DAN SIAP DISERAHKAN ===");
  console.log(
    "Ketika membuka halaman '/masuk', sistem akan otomatis menampilkan layar:"
  );
  console.log(
    "👉 'Buat Akun Admin Desa Pertama (Superadmin)' untuk didaftarkan oleh Perangkat Desa."
  );
}

main().catch((error) => {
  console.error("Gagal membersihkan database:", error);
  process.exitCode = 1;
});
