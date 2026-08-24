# Checklist Migrasi Database ke Google Sheets

## Sebelum migrasi

- [ ] Arsip proyek dan `data.db` lama sudah dibuat.
- [ ] Akun Google resmi desa sudah ditentukan sebagai pemilik spreadsheet.
- [ ] Google Sheets API sudah aktif.
- [ ] Service account dan key JSON sudah dibuat.
- [ ] Private key hanya disimpan di environment hosting.

## Menyiapkan spreadsheet

- [ ] `Database-UMKM-Google-Sheets.xlsx` sudah diunggah.
- [ ] File sudah dikonversi menjadi format Google Sheets.
- [ ] Service account sudah diberi akses Editor.
- [ ] Nama 14 tab data tidak berubah.
- [ ] Header baris pertama tidak berubah.

## Konfigurasi aplikasi

- [ ] `DATABASE_PROVIDER=google-sheets`.
- [ ] `GOOGLE_SHEETS_SPREADSHEET_ID` benar.
- [ ] `GOOGLE_SERVICE_ACCOUNT_EMAIL` benar.
- [ ] `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` benar.
- [ ] `SESSION_SECRET` produksi sudah aman.

## Verifikasi teknis

- [ ] `npm ci` berhasil.
- [ ] `npm run test:data` berhasil.
- [ ] `npm run sheets:setup` berhasil.
- [ ] `npm run sheets:check` berhasil.
- [ ] Pemeriksaan TypeScript berhasil.
- [ ] Build produksi berhasil.

## Uji fitur tanpa mengubah tampilan

- [ ] Beranda menampilkan UMKM.
- [ ] Pencarian, kategori, dan filter dusun bekerja.
- [ ] Detail UMKM, kontak, jam buka, dan produk tampil.
- [ ] Detail produk tampil.
- [ ] Login admin dan pemilik berhasil.
- [ ] Dashboard pemilik menampilkan UMKM dan produk.
- [ ] Tambah produk berhasil dan muncul di tab `PRODUCTS`.
- [ ] Ubah ketersediaan produk berhasil.
- [ ] Pendaftaran UMKM masuk ke tab `SUBMISSIONS`.
- [ ] Setujui, revisi, dan tolak pengajuan berhasil.
- [ ] Audit log bertambah.
- [ ] Tangguhkan/aktifkan UMKM berhasil.

## Aktivasi produksi

- [ ] Password akun demo sudah diganti.
- [ ] Spreadsheet tidak dibagikan secara publik.
- [ ] Hanya pengelola berwenang yang memiliki akses.
- [ ] Deployment lama tetap tersedia untuk rollback sementara.
- [ ] Tidak ada dua versi aplikasi yang menulis ke penyimpanan berbeda.
