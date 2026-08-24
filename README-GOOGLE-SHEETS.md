# Website UMKM Temon Wetan — Database Google Sheets

Versi ini mempertahankan tampilan, halaman, dashboard, autentikasi JWT, hash kata sandi, dan seluruh alur website. Perubahan hanya berada pada lapisan penyimpanan: SQLite/LibSQL dan Drizzle telah diganti dengan Google Sheets API.

## Isi paket

- `src/db/google-sheets-store.ts`: koneksi server ke Google Sheets API.
- `src/db/schema.ts`: kontrak 14 tab, tipe kolom, nilai enum, default, dan aturan unik.
- `src/db/memory-store.ts`: provider kosong untuk build/test tanpa jaringan; tidak digunakan di produksi.
- `src/db/validate-database.ts`: pemeriksaan ID, relasi, duplikasi, dan JSON snapshot.
- `spreadsheet/Database-UMKM-Google-Sheets.xlsx`: template siap impor dengan seluruh data lama.
- `spreadsheet/seed-data.json`: salinan data lama untuk inisialisasi otomatis.
- `scripts/setup-google-sheets.ts`: membuat tab/header/format/validasi dan, jika diminta, mengisi data awal.
- `scripts/check-google-sheets.ts`: memeriksa spreadsheet produksi.
- `scripts/export-sqlite.py`: alat migrasi satu kali jika database lama berubah lagi.
- `scripts/hash-password.ts`: membuat hash `scrypt` untuk kolom `password_hash`.
- `.env.example`: contoh konfigurasi aplikasi.

## Cara paling cepat memasang

### 1. Impor template ke Google Sheets

1. Buka Google Drive dengan akun resmi desa.
2. Unggah `spreadsheet/Database-UMKM-Google-Sheets.xlsx`.
3. Buka file tersebut menggunakan Google Sheets.
4. Pilih **File → Save as Google Sheets/Simpan sebagai Google Spreadsheet** agar file benar-benar berubah menjadi format Google Sheets.
5. Jangan mengubah nama tab, header baris pertama, atau urutan kolom.

Template sudah berisi 14 tab data dan satu tab `PETUNJUK`. Data dari `data.db` lama sudah dimasukkan, termasuk 6 pengguna, 5 kategori, 5 UMKM, 6 produk, 35 jam operasional, 2 pengajuan, dan 1 audit log.

### 2. Aktifkan Google Sheets API

1. Buat atau pilih project di Google Cloud Console.
2. Aktifkan **Google Sheets API**.
3. Buka **IAM & Admin → Service Accounts** dan buat service account khusus website UMKM.
4. Pada service account, buat key bertipe JSON.
5. Simpan nilai `client_email` dan `private_key` dari file JSON tersebut pada pengelola environment hosting; jangan menaruh file JSON ke repository.

Dokumentasi resmi:

- https://developers.google.com/workspace/sheets/api/quickstart/nodejs
- https://cloud.google.com/iam/docs/keys-create-delete

### 3. Beri akses spreadsheet

1. Buka spreadsheet hasil impor.
2. Klik **Bagikan/Share**.
3. Tambahkan nilai `client_email` service account sebagai **Editor**.
4. Jangan mengubah akses umum menjadi publik.

Panduan berbagi Google Sheets: https://support.google.com/docs/answer/9331169

### 4. Pasang environment variable

Salin `.env.example` menjadi `.env.local` untuk komputer pengembangan atau masukkan variabel yang sama pada Vercel/hosting:

```env
DATABASE_PROVIDER=google-sheets
GOOGLE_SHEETS_SPREADSHEET_ID=isi_id_dari_url_spreadsheet
GOOGLE_SERVICE_ACCOUNT_EMAIL=nama-service-account@project-id.iam.gserviceaccount.com
GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEETS_CACHE_TTL_MS=15000
SESSION_SECRET=ganti-dengan-rahasia-acak-minimal-32-karakter
```

ID spreadsheet adalah bagian di antara `/d/` dan `/edit` pada URL:

```text
https://docs.google.com/spreadsheets/d/ID_SPREADSHEET/edit
```

Pada Vercel, private key biasanya ditempel sebagai satu baris dan karakter baris baru disimpan sebagai `\n`. Kode aplikasi akan mengubahnya kembali menjadi baris asli saat dijalankan.

### 5. Validasi dan jalankan

```bash
npm ci
npm run sheets:setup
npm run sheets:check
npm run build
npm start
```

`sheets:setup` aman untuk spreadsheet yang sudah berisi data: perintah ini menambahkan tab yang belum ada, memastikan header, memasang format tanggal, dropdown enum, dan lebar kolom tanpa menghapus data.

## Jika mulai dari spreadsheet kosong

1. Buat satu Google Spreadsheet kosong.
2. Atur environment variable dan bagikan spreadsheet ke service account.
3. Jalankan:

```bash
npm run sheets:setup
npm run sheets:seed
npm run sheets:check
```

`sheets:seed` hanya berjalan jika semua tab data masih kosong. Jika spreadsheet berisi data, perintah akan berhenti untuk mencegah penimpaan.

Opsi `--force` tersedia, tetapi hanya boleh digunakan setelah membuat salinan cadangan:

```bash
npm run sheets:seed -- --force
```

## Migrasi ulang dari SQLite lama

Template dan `seed-data.json` dalam paket ini sudah memuat data lama sehingga langkah berikut tidak perlu dilakukan pada instalasi normal. Gunakan hanya jika `data.db` lama berubah setelah paket ini dibuat.

```bash
python3 scripts/export-sqlite.py /lokasi/data.db spreadsheet/seed-data.generated.json
npm run sheets:seed -- --file=spreadsheet/seed-data.generated.json
npm run sheets:check
```

Jika spreadsheet target sudah berisi data dan memang boleh ditimpa, buat backup lalu tambahkan `--force`:

```bash
npm run sheets:seed -- --file=spreadsheet/seed-data.generated.json --force
```

SQLite hanya dibaca oleh script migrasi satu kali. Website produksi tidak mengimpor, membuka, atau membutuhkan SQLite.

## Struktur tab

| Tab | Isi |
|---|---|
| `USERS` | Akun admin/pemilik dan hash kata sandi |
| `CATEGORIES` | Kategori UMKM |
| `UMKM` | Profil usaha |
| `UMKM_OWNERSHIPS` | Hubungan pengguna dengan UMKM |
| `LOCATIONS` | Alamat dan wilayah |
| `CONTACTS` | WhatsApp, telepon, email, dan media sosial |
| `BUSINESS_HOURS` | Jam operasional |
| `PRODUCTS` | Produk UMKM |
| `PRODUCT_VARIANTS` | Varian produk |
| `MEDIA` | Metadata dan URL media |
| `SUBMISSIONS` | Pengajuan pendaftaran/perubahan |
| `REVIEW_ACTIONS` | Keputusan admin |
| `AUDIT_LOGS` | Riwayat aktivitas penting |
| `NOTIFICATIONS` | Notifikasi pengguna |

Tab `PETUNJUK` hanya untuk manusia dan diabaikan aplikasi.

## Pengelolaan sehari-hari

Perangkat desa tetap disarankan menggunakan dashboard admin website. Spreadsheet berfungsi sebagai sumber data dan sarana pemeriksaan/cadangan. Jika perlu mengedit langsung:

- jangan mengubah baris header;
- jangan mengurutkan satu kolom saja—urutkan seluruh rentang;
- jangan mengganti `id`, `umkm_id`, `user_id`, atau ID relasi lain tanpa memahami hubungannya;
- gunakan pilihan dropdown untuk status;
- gunakan nilai boolean `TRUE/FALSE`;
- jangan menyimpan file gambar di dalam sel; masukkan URL pada kolom yang tersedia;
- jalankan `npm run sheets:check` setelah perubahan besar.

## Password dan keamanan

- Kolom `password_hash` berisi hash `scrypt`, bukan password asli.
- Spreadsheet harus privat dan hanya dibagikan kepada pengelola yang berwenang.
- Service account hanya perlu diberi akses ke spreadsheet UMKM, bukan seluruh Google Drive.
- Jangan menaruh private key, `.env.local`, atau file JSON service account di Git/repository.
- Ganti password akun demo sebelum penggunaan resmi.

Untuk menghasilkan hash baru:

```bash
npm run auth:hash -- "kata-sandi-baru-minimal-8-karakter"
```

Salin hasilnya ke `USERS.password_hash`. Hapus perintah dari riwayat terminal bila komputer digunakan bersama.

## Cache dan waktu munculnya perubahan

- Adapter menyimpan hasil baca selama 15 detik secara default untuk mengurangi pemakaian API.
- Halaman publik memiliki revalidasi Next.js hingga 60 detik.
- Perubahan melalui dashboard memicu revalidasi halaman terkait.
- Nilai `GOOGLE_SHEETS_CACHE_TTL_MS=0` dapat digunakan untuk mematikan cache adapter, tetapi akan meningkatkan jumlah request API.

## Pemecahan masalah

### `403 PERMISSION_DENIED`

- Pastikan Google Sheets API aktif pada project yang sama.
- Pastikan spreadsheet dibagikan sebagai Editor ke email service account yang tepat.
- Pastikan private key dan email berasal dari service account yang sama.

### `404 Requested entity was not found`

- Periksa `GOOGLE_SHEETS_SPREADSHEET_ID`.
- Pastikan file sudah disimpan sebagai format Google Sheets, bukan hanya `.xlsx` yang dibuka dalam mode Office.

### `Header tab ... tidak sesuai`

- Kembalikan nama dan urutan kolom sesuai template.
- Jangan menggunakan `--force` sebelum membuat backup dan memastikan tidak ada kolom tambahan penting.

### Data relasi tidak ditemukan

- Jalankan `npm run sheets:check`.
- Periksa ID pada tab induk dan tab anak, misalnya `UMKM.id` dengan `PRODUCTS.umkm_id`.

### Build lokal tanpa kredensial Google

Gunakan provider memori kosong hanya untuk pemeriksaan build:

```bash
DATABASE_PROVIDER=memory npm run build
```

Pengujian struktur serta baca/tulis menggunakan salinan data awal:

```bash
npm run test:data
```

## Rollback

Sebelum aktivasi produksi, simpan:

1. arsip proyek asli;
2. salinan `data.db` lama di lokasi privat;
3. salinan Google Sheets sebelum migrasi atau perubahan massal.

Jika perlu rollback, arahkan kembali deployment ke versi aplikasi lama beserta database lamanya. Jangan menjalankan dua versi yang menulis ke dua penyimpanan berbeda secara bersamaan.
