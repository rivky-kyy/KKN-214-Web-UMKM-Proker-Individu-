---
doc_id: TECHNICAL-ARCHITECTURE
title: Arsitektur Teknis
version: 1.1.0
status: active
last_updated: 2026-08-23
canonical_for: stack_modul_integrasi_penyimpanan_dan_deployment
update_when: stack_hosting_database_storage_auth_integrasi_atau_batas_sistem_berubah
---

# Arsitektur Teknis

## Snapshot implementasi saat ini

| Lapisan | Implementasi prototipe |
|---|---|
| UI | React + TypeScript |
| Framework | Next.js 15 App Router |
| Build | Next.js |
| Styling | CSS responsif; Tailwind tersedia pada proyek |
| Data | 14 tab terstruktur pada Google Sheets |
| Hosting | Runtime Node.js yang mendukung Next.js |
| Persistensi | Google Sheets API melalui service account |
| Media upload | Belum aktif |
| Autentikasi aplikasi | JWT pada cookie HttpOnly dan hash password scrypt |

Rute prototipe yang sudah ada: `/`, `/jelajahi`, `/umkm/[slug]`, `/produk/[slug]`, `/daftar`, `/dashboard/pemilik`, dan `/dashboard/admin`.

## Arsitektur target MVP

```mermaid
flowchart TD
    A["Browser pengunjung/pemilik/admin"] --> B["Web application"]
    B --> C["Server routes dan service layer"]
    C --> D["Authentication dan authorization"]
    C --> E["Google Sheets API"]
    C --> F["Object storage media"]
    C --> G["Notification provider"]
    C --> H["Audit dan observability"]
```

## Prinsip arsitektur

1. **Server menjadi otoritas.** Validasi izin dan perubahan status tidak hanya dilakukan di browser.
2. **Pisahkan domain.** Katalog, identitas, moderasi, media, dan notifikasi memiliki service/logic terpisah.
3. **Deny by default.** Akses ditolak kecuali peran dan kepemilikan sesuai.
4. **Public read, protected write.** Katalog aktif dapat dibaca publik; perubahan memerlukan sesi sah.
5. **Soft delete dan audit.** Data bisnis tidak dihapus langsung.
6. **Media privat terpisah.** Foto publik dan dokumen legalitas tidak menggunakan kebijakan akses yang sama.
7. **Progressive enhancement.** Konten inti tetap terbaca meski JavaScript lambat.

## Stack target yang direkomendasikan

### Aplikasi

- TypeScript.
- React dengan App Router.
- Server-rendering untuk halaman publik dan metadata.
- Client component hanya untuk pencarian interaktif, formulir, dan dashboard yang memerlukannya.

### Persistensi spreadsheet

- Google Sheets menjadi sumber data produksi dengan 14 tab yang mengikuti entitas lama.
- Aplikasi mengakses Sheets hanya dari server melalui service account.
- `src/db/schema.ts` menentukan nama tab, header, tipe data, enum, default, dan aturan unik.
- `src/db/google-sheets-store.ts` menyediakan operasi baca, tambah, ubah, cache, dan validasi header.
- Relasi dan keunikan diperiksa oleh aplikasi karena Google Sheets tidak menyediakan foreign key atau index database.

### Penyimpanan media

- Object storage untuk foto dan dokumen.
- Bucket/path publik untuk media yang telah disetujui.
- Akses privat/signed untuk dokumen legalitas.
- Simpan metadata/URL file pada tab `MEDIA`, bukan byte besar di spreadsheet.

### Autentikasi

- Sesi server-side atau token aman berbasis cookie `HttpOnly`, `Secure`, dan `SameSite` sesuai kebutuhan.
- Role: `owner`, `admin`, `superadmin`.
- Relasi kepemilikan diperiksa pada setiap operasi tulis.
- Verifikasi email/telepon sebelum pengajuan final.

## Struktur modul yang disarankan

```text
app/
  (public)/
  (auth)/
  dashboard/
  api/
components/
  public/
  forms/
  dashboard/
  shared/
domain/
  umkm/
  products/
  submissions/
  moderation/
  users/
  media/
db/
  schema.ts
  store.ts
  google-sheets-store.ts
  validate-database.ts
lib/
  auth/
  validation/
  storage/
  notifications/
  audit/
```

Struktur aktual boleh berbeda, tetapi tanggung jawab domain tidak boleh bercampur ke dalam komponen presentasi.

## Aliran pembacaan publik

1. Request halaman publik masuk.
2. Server membaca UMKM berstatus `active`.
3. Query mengambil hanya field publik.
4. Metadata halaman dibuat dari record yang sama.
5. Media publik dirender dengan ukuran responsif.
6. Data privat tidak pernah dikirim ke client.

## Aliran perubahan pemilik

1. Periksa sesi.
2. Validasi payload server-side.
3. Periksa kepemilikan UMKM.
4. Tentukan apakah perubahan dapat langsung terbit atau memerlukan review.
5. Tulis perubahan melalui adapter Google Sheets dan tangani kegagalan setiap langkah.
6. Catat audit event.
7. Kirim status/notifikasi.
8. Kembalikan respons tanpa data sensitif.

## Aliran verifikasi admin

Gunakan version number, pemeriksaan status, dan write queue untuk:

- mengunci/memastikan versi pengajuan yang diperiksa;
- menyimpan keputusan;
- memperbarui status UMKM;
- menulis catatan admin;
- mencatat audit;
- memicu notifikasi setelah transaksi berhasil.

Hindari kondisi ketika dua admin menyetujui versi yang berbeda tanpa peringatan. Gunakan version number atau optimistic locking.

## Batas data dan cache

- Halaman publik dapat di-cache dan direvalidasi setelah publikasi/perubahan.
- Dashboard dan dokumen privat tidak boleh menggunakan cache publik.
- URL media publik dapat dicache panjang jika nama file immutable/versioned.
- Perubahan status `suspended` harus segera menghilangkan profil dari cache publik.

## Pencarian

MVP melakukan filter dan pengurutan pada lapisan server untuk:

- nama ternormalisasi;
- kategori;
- lokasi;
- status;
- tanggal pembaruan.

Jika data meningkat, evaluasi full-text search atau search service. Jangan menambah search service sebelum kebutuhan terukur.

## Integrasi eksternal

| Integrasi | Tujuan | Aturan fallback |
|---|---|---|
| WhatsApp deep link | Menghubungi penjual | Tampilkan nomor telepon |
| Google Maps/penyedia peta | Petunjuk lokasi | Tampilkan alamat teks |
| Email/notifikasi | Status pengajuan | Tampilkan notifikasi dashboard |

Tidak ada payment gateway pada MVP.

## Environment dan rahasia

- Rahasia tidak boleh masuk source control atau dokumentasi publik.
- Pisahkan konfigurasi development dan production.
- Contoh environment hanya berisi nama key, bukan nilai asli.
- Rotasi rahasia jika pernah terekspos.

Contoh kategori konfigurasi:

```text
APP_ORIGIN
SESSION_SECRET
GOOGLE_SHEETS_SPREADSHEET_ID
GOOGLE_SERVICE_ACCOUNT_EMAIL
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
GOOGLE_SHEETS_CACHE_TTL_MS
PUBLIC_MEDIA_BINDING
PRIVATE_DOCUMENT_BINDING
EMAIL_PROVIDER_KEY
```

Nama aktual menyesuaikan hosting dan harus dicatat ketika implementasi dibuat.

## Migrasi

- Struktur spreadsheet dikendalikan oleh `src/db/schema.ts` dan diverifikasi dengan `npm run sheets:check`.
- Jangan mengganti nama, menghapus, atau mengurutkan ulang header tab tanpa perubahan kode yang sesuai.
- `scripts/setup-google-sheets.ts` menambah tab/header yang hilang tanpa menghapus data.
- `scripts/export-sqlite.py` hanya digunakan satu kali untuk menyalin data lama; website produksi tidak memakai SQLite.
- Buat salinan spreadsheet sebelum perubahan struktur atau seed dengan `--force`.

## Observability

Minimal mencatat:

- error server dengan correlation ID;
- kegagalan autentikasi tanpa menyimpan kata sandi/token;
- kegagalan upload;
- kegagalan notifikasi;
- durasi query lambat;
- keputusan moderasi pada audit log.

## Deployment

1. Jalankan pemeriksaan tipe/lint sesuai proyek.
2. Jalankan unit dan integration test.
3. Jalankan `npm run sheets:check` pada spreadsheet target.
4. Build produksi.
5. Deploy versi immutable.
6. Jalankan smoke test pada rute publik, detail, autentikasi, dan dashboard.
7. Pantau error setelah rilis.

## Batas implementasi agen

- Jangan mengganti stack atau struktur hosting tanpa keputusan eksplisit.
- Jangan menambahkan transaksi/pembayaran pada MVP.
- Jangan membuat akses dokumen privat melalui URL publik.
- Jangan menaruh logika izin hanya pada UI.
- Jangan mengubah data contoh menjadi klaim data UMKM nyata.
