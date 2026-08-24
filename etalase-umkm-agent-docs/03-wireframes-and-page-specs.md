---
doc_id: WIREFRAMES
title: Wireframe dan Spesifikasi Halaman
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: susunan_komponen_per_halaman
update_when: layout_urutan_konten_cta_atau_responsive_behavior_berubah
---

# Wireframe dan Spesifikasi Halaman

Dokumen ini menjelaskan urutan informasi dan komponen. Rincian warna dan gaya berada di `05-ui-design-system.md`.

## 1. Beranda `/`

### Tujuan

Mengantar pengunjung kepada pencarian dan minimal satu hasil UMKM sejak tampilan awal.

### Urutan komponen

1. Header dan navigasi.
2. Label “Etalase digital usaha lokal”.
3. Judul utama dan penjelasan singkat.
4. Pencarian “Cari UMKM atau produk”.
5. Jumlah UMKM terdaftar.
6. Foto produk lokal pendukung.
7. Daftar kategori.
8. UMKM pilihan.
9. Produk unggulan.
10. Cara menggunakan dalam tiga langkah.
11. CTA “Daftarkan UMKM”.
12. Footer.

### CTA

- Utama: `Cari sekarang`
- Sekunder: `Lihat semua UMKM`
- Pemilik: `Daftarkan UMKM`

### Mobile

- Hero menjadi satu kolom.
- Tombol cari memenuhi lebar.
- Kategori dapat digeser horizontal.
- Kartu tampil satu kolom.
- Navigasi bawah aktif.

## 2. Jelajahi UMKM `/jelajahi`

### Tujuan

Membantu pengunjung mencari dan mempersempit pilihan UMKM.

### Urutan komponen

1. Header.
2. Judul halaman dan penjelasan.
3. Kolom pencarian.
4. Pilihan wilayah/dusun.
5. Chip kategori.
6. Jumlah hasil dan filter aktif.
7. Grid kartu UMKM.
8. Pagination atau “Tampilkan lebih banyak” saat data besar.
9. Empty state jika tidak ada hasil.
10. Footer dan navigasi mobile.

### Kartu UMKM

- Foto sampul.
- Badge terverifikasi.
- Kategori.
- Nama UMKM.
- Deskripsi maksimal dua baris.
- Lokasi.
- Jumlah produk.
- CTA `Lihat etalase`.

### Keadaan wajib

- Default/all results.
- Filter aktif.
- Pencarian berjalan.
- Tidak ada hasil.
- Memuat data.
- Gagal memuat data.

## 3. Detail UMKM `/umkm/[slug]`

### Tujuan

Menjadi etalase publik untuk satu UMKM.

### Urutan komponen

1. Breadcrumb.
2. Foto sampul.
3. Avatar/logo, kategori, verifikasi, nama, dan ringkasan.
4. CTA WhatsApp, telepon, dan lokasi.
5. Grid produk.
6. Cerita/tentang UMKM.
7. Kartu informasi: alamat, jam, kontak, peta, tanggal pembaruan.
8. Rekomendasi UMKM terkait.
9. Footer.

### Aturan

- CTA kontak tampil tanpa perlu masuk.
- Nomor kontak dan alamat hanya tampil jika pemilik menyetujui publikasi.
- Tanggal pembaruan terakhir harus terlihat.
- Badge “Terverifikasi” hanya berasal dari status sistem.

### Mobile

- Foto sampul lebih pendek.
- Informasi dan produk menjadi satu kolom.
- CTA WhatsApp menjadi bilah tindakan di bawah.

## 4. Detail Produk `/produk/[slug]`

### Tujuan

Menjelaskan produk dan mengarahkan pertanyaan kepada UMKM penjual.

### Urutan komponen

1. Breadcrumb.
2. Galeri foto.
3. Kategori dan ketersediaan.
4. Nama dan harga/rentang harga.
5. Deskripsi.
6. Varian atau ukuran jika tersedia.
7. CTA `Tanya produk via WhatsApp`.
8. Catatan bahwa transaksi dilakukan langsung dengan penjual.
9. Identitas UMKM penjual.
10. Produk lain dari UMKM yang sama.

### Pesan WhatsApp

`Halo [Nama UMKM], saya melihat produk [Nama Produk] di Etalase UMKM Desa. Apakah produk ini masih tersedia?`

## 5. Pendaftaran `/daftar`

### Tujuan

Memungkinkan pemilik mengirim profil usaha tanpa bantuan teknis.

### Struktur lima tahap

1. Data pemilik.
2. Profil UMKM.
3. Lokasi dan kontak.
4. Produk pertama.
5. Tinjau dan kirim.

### Komponen tetap

- Stepper/progres.
- Simpan draf.
- Kembali.
- Simpan dan lanjutkan.
- Pesan validasi pada field.
- Penjelasan privasi.

### Halaman keberhasilan

- Nama UMKM.
- Nomor pengajuan.
- Status “Menunggu verifikasi”.
- Penjelasan proses berikutnya.
- Link dashboard pemilik.

## 6. Dashboard Pemilik `/dashboard/pemilik`

### Navigasi

- Ringkasan.
- Profil UMKM.
- Produk.
- Kontak dan lokasi.
- Jam operasional.
- Galeri.
- Pengaturan akun.

### Ringkasan

- Kelengkapan profil.
- Status verifikasi.
- Jumlah produk aktif.
- Catatan perbaikan.
- Tanggal pembaruan terakhir.
- Aktivitas terbaru.

### Daftar produk

- Foto dan nama.
- Harga.
- Status tersedia.
- Terakhir diperbarui.
- Edit, nonaktifkan, dan arsipkan.
- CTA tambah produk.

### Mobile

- Sidebar menjadi menu ringkas.
- Statistik dua kolom atau satu kolom.
- Tabel berubah menjadi kartu/daftar yang dapat dibaca tanpa scroll halaman horizontal.

## 7. Dashboard Admin `/dashboard/admin`

### Navigasi

- Ringkasan.
- Verifikasi.
- Semua UMKM.
- Produk.
- Kategori.
- Pengguna.
- Laporan.
- Pengaturan.

### Ringkasan

- UMKM aktif.
- Menunggu verifikasi.
- Perlu perbaikan.
- Produk aktif.
- Data lama/tidak aktif.

### Antrean verifikasi

- Nama UMKM dan kategori.
- Nama pemilik.
- Tanggal masuk.
- Status.
- Indikator duplikasi.
- CTA periksa.

### Layar pemeriksaan

- Data pengajuan dan pratinjau publik berdampingan pada desktop.
- Dokumen privat hanya terlihat untuk petugas berwenang.
- Tindakan: setujui, minta perbaikan, tolak.
- Catatan wajib untuk perbaikan/penolakan.
- Konfirmasi sebelum keputusan final.

## 8. Masuk dan pemulihan akun

### Masuk

- Email/nomor telepon.
- Kata sandi atau metode autentikasi yang dipilih.
- Lupa kata sandi.
- Link pendaftaran pemilik.
- Pesan kegagalan yang tidak membocorkan keberadaan akun.

### Pemulihan

- Permintaan tautan/kode pemulihan.
- Verifikasi.
- Kata sandi baru.
- Konfirmasi berhasil.

## Pola keadaan global

| Keadaan | Tampilan |
|---|---|
| Loading | Skeleton dengan ukuran sama seperti konten akhir |
| Empty | Penjelasan singkat dan satu tindakan pemulihan |
| Error | Pesan manusiawi, tindakan coba lagi, kode hanya untuk log |
| Success | Konfirmasi tindakan dan langkah berikutnya |
| Offline/lambat | Pertahankan konten lama bila aman dan berikan status koneksi |

