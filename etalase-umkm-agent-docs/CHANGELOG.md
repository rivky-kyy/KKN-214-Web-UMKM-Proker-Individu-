---
doc_id: CHANGELOG
title: Riwayat Perubahan Dokumentasi dan Produk
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: riwayat_perubahan
---

# Changelog

Format mengikuti prinsip *Keep a Changelog* dan semantic versioning. Entri terbaru ditempatkan paling atas.

## [Unreleased]

### Changed

- **Persistensi spreadsheet:** SQLite/LibSQL dan Drizzle ORM diganti dengan adapter Google Sheets API tanpa mengubah tampilan, route, autentikasi, dashboard, atau alur bisnis.
- **Kontrak data:** 14 tabel lama dipertahankan sebagai 14 tab Google Sheets dengan tipe, enum, nilai default, aturan unik, cache, dan pemeriksaan relasi pada server.
- **Migrasi data:** Seluruh data `data.db` lama disalin ke template `.xlsx` dan `spreadsheet/seed-data.json`.

### Removed

- Dependensi runtime `@libsql/client`, `drizzle-orm`, `drizzle-kit`, konfigurasi Drizzle, dan seed SQLite dari aplikasi produksi.

### Added

- Template `Database-UMKM-Google-Sheets.xlsx`, script setup/seed/check, export SQLite satu kali, generator hash password, checklist migrasi, dan dokumentasi pemasangan.
- **Inisialisasi Proyek & Arsitektur (Milestone 0 & 1):** Setup Next.js 15 App Router, React 19, TypeScript strict mode, Tailwind CSS v4, Lucide React, dan Plus Jakarta Sans.
- **Skema Database & ORM:** Implementasi Drizzle ORM dengan LibSQL/SQLite yang memuat 14 entitas lengkap (`users`, `umkm`, `products`, `product_variants`, `locations`, `contacts`, `business_hours`, `categories`, `media`, `submissions`, `review_actions`, `audit_logs`, `notifications`, `umkm_ownerships`).
- **Seeding Data:** Script seed data development resmi yang memuat akun demo (Superadmin, Admin Desa, Pemilik UMKM), 5 kategori usaha, 5 profil UMKM terverifikasi lengkap dengan jam buka & produk, antrean pengajuan verifikasi, dan audit log awal.
- **Fitur Publik Lengkap:**
  - Halaman Beranda (`/`) dengan hero search, category chips, UMKM pilihan, produk unggulan, panduan 3 langkah, dan CTA pendaftaran.
  - Halaman Jelajahi (`/jelajahi`) dengan pencarian teks, filter wilayah dusun, filter kategori, dan empty state.
  - Halaman Detail UMKM (`/umkm/[slug]`) dengan foto cover, badge verifikasi resmi, deep link WhatsApp & telepon, jam buka per hari, dan katalog produk.
  - Halaman Detail Produk (`/produk/[slug]`) dengan foto 1:1, status ketersediaan, harga terformat Rupiah, varian, dan tombol WhatsApp dengan pesan terformat otomatis.
- **Pendaftaran UMKM 5 Tahap (`/daftar`):** Wizard interaktif dengan penyimpanan draf lokal (`localStorage`), validasi bertahap, dan pengiriman snapshot pengajuan ke database.
- **Autentikasi & Hak Akses (`/masuk`):** Sistem autentikasi sesi berbasis cookie HttpOnly aman, password hashing (scrypt), serta 1-klik quick login demo untuk mempermudah evaluasi.
- **Dashboard Pemilik UMKM (`/dashboard/pemilik`):** Halaman ringkasan profil, manajemen produk (tambah produk baru & toggle ketersediaan Tersedia/Habis/Pre-Order), dan notifikasi catatan revisi admin.
- **Dashboard Admin Desa (`/dashboard/admin`):** Antrean verifikasi pengajuan, modal snapshot review data pemohon & produk, aksi Setujui / Minta Perbaikan / Tolak, fitur Tangguhkan UMKM, dan viewer Audit Trail Log persisten.
- **API Endpoints:** Route handlers `/api/public/umkm` dan `/api/public/categories`.

### Changed

- **Pembaruan Wilayah & Branding Resmi (OD-001 & OD-002):** Mengintegrasikan nama desa resmi **Desa Temon Wetan** (Kapanewon Temon, Kabupaten Kulon Progo, DIY) serta 7 dukuh resmi (**Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan**) ke dalam basis data, opsi filter katalog, formulir pendaftaran, dan antarmuka header/footer.
- `RAG-KNOWLEDGE-BASE.md`: Memindahkan status backend persisten, autentikasi sesi, verifikasi pengajuan, dan katalog publik dari prototipe/PLAN menjadi fitur aktif terimplementasi (FACT), serta mencatat resolusi OD-001 dan OD-002.
- `README.md` versi 1.1.0 kini menjadikan master prompt sebagai pintu masuk operasional agen.
- `RAG-KNOWLEDGE-BASE.md` versi 1.1.0 kini merutekan proses onboarding agen baru melalui master prompt.

## [1.0.0] — 2026-08-22

### Added

- Konsep direktori marketplace multi-UMKM.
- Sitemap dan alur pengunjung, pemilik, serta admin.
- Wireframe/spesifikasi halaman publik, pendaftaran, dan dashboard.
- Product requirements dengan prioritas P0–P2.
- Sistem UI/UX, responsivitas, aksesibilitas, dan microcopy.
- Aturan bisnis untuk peran, status, verifikasi, moderasi, privasi, dan audit.
- Arsitektur teknis target untuk database, media, autentikasi, cache, dan deployment.
- Model data konseptual serta kontrak API publik, pemilik, dan admin.
- Strategi pengujian, keamanan, performa, dan definition of done.
- Instruksi kerja agen AI.
- RAG Knowledge Base sebagai entry point, router konteks, dan protokol pembaruan.

### Current implementation snapshot

- Prototipe high-fidelity tersedia untuk Beranda, Jelajahi, Detail UMKM, Detail Produk, Pendaftaran, Dashboard Pemilik, dan Dashboard Admin.
- Data masih berupa contoh lokal.
- Backend persisten, autentikasi aplikasi, unggah media, dan workflow verifikasi nyata belum aktif.

## Aturan menambah entri

1. Tambahkan perubahan ke bagian `Unreleased`.
2. Gunakan kategori Added, Changed, Fixed, Security, Deprecated, Removed, atau Documentation.
3. Jelaskan dampak pengguna/agen, bukan hanya nama file.
4. Sebutkan ID kebutuhan/keputusan jika tersedia.
5. Saat rilis, pindahkan isi `Unreleased` ke versi dan tanggal baru.
6. Jangan menghapus riwayat; koreksi kesalahan dengan entri baru.

Contoh:

```markdown
### Changed

- FR-OWN-008: perubahan nomor kontak utama kini selalu memerlukan verifikasi ulang.
- RAG 1.1.0: status autentikasi dipindahkan dari PLAN menjadi FACT setelah backend aktif.
```
