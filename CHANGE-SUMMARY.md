# Ringkasan Perubahan Database

## Yang berubah

- Penyimpanan SQLite/LibSQL + Drizzle diganti dengan Google Sheets API.
- Empat belas tabel lama dipertahankan sebagai empat belas tab spreadsheet.
- Query domain membaca dan menggabungkan baris melalui adapter spreadsheet.
- Operasi tambah/ubah menulis ke spreadsheet dari server.
- Data lama sudah tersedia dalam template `.xlsx` dan `seed-data.json`.
- Tersedia script setup, seed, pemeriksaan integritas, ekspor ulang, test, dan generator hash password.

## Yang tidak berubah

- Seluruh file tampilan pada `src/app` dan `src/components`.
- Desain, navigasi, URL, serta komponen publik.
- Dashboard admin dan pemilik.
- Wizard pendaftaran UMKM.
- JWT, cookie HttpOnly, serta algoritma hash password scrypt.
- Alur persetujuan, revisi, penolakan, penangguhan, dan audit.
- Penyimpanan foto berbasis URL yang sudah digunakan aplikasi.

## Berkas lama yang tidak digunakan lagi

- `data.db` tidak dimasukkan dalam paket hasil dan hanya perlu disimpan privat sebagai backup.
- `drizzle.config.ts` dihapus.
- `src/db/seed.ts` diganti dengan setup/seed Google Sheets.
- Dependensi `@libsql/client`, `drizzle-orm`, dan `drizzle-kit` dihapus dari package serta lockfile.

Panduan pemasangan lengkap terdapat pada `README-GOOGLE-SHEETS.md`.
