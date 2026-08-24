---
doc_id: PRODUCT-REQUIREMENTS
title: Product Requirements Document
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: kebutuhan_fungsional_dan_prioritas
update_when: fitur_prioritas_atau_kriteria_penerimaan_berubah
---

# Product Requirements Document

## Prioritas

- **P0:** wajib untuk peluncuran MVP.
- **P1:** penting setelah alur inti stabil.
- **P2:** pengembangan lanjutan.

## Kebutuhan publik

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-PUB-001 | P0 | Melihat daftar UMKM terbit | Hanya UMKM aktif dan disetujui yang tampil |
| FR-PUB-002 | P0 | Mencari UMKM dan produk | Nama UMKM dan nama produk dapat ditemukan |
| FR-PUB-003 | P0 | Filter kategori | Hasil berubah sesuai kategori aktif |
| FR-PUB-004 | P0 | Filter lokasi/dusun | Hasil hanya berasal dari wilayah yang dipilih |
| FR-PUB-005 | P0 | Melihat detail UMKM | Profil, produk, alamat, jam, dan kontak tampil sesuai izin |
| FR-PUB-006 | P0 | Melihat detail produk | Foto, nama, harga, deskripsi, varian, ketersediaan, dan penjual tampil |
| FR-PUB-007 | P0 | Menghubungi penjual | WhatsApp/telepon dapat dibuka tanpa akun |
| FR-PUB-008 | P0 | Membuka lokasi | Tautan peta memakai alamat atau koordinat yang tersimpan |
| FR-PUB-009 | P0 | Berbagi halaman | URL halaman UMKM/produk dapat dibagikan dengan metadata tepat |
| FR-PUB-010 | P1 | Pagination/load more | Tidak memuat seluruh katalog besar sekaligus |
| FR-PUB-011 | P1 | UMKM pilihan | Hanya admin dapat mengatur status pilihan |

## Kebutuhan akun dan autentikasi

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-AUTH-001 | P0 | Membuat akun pemilik | Kontak diverifikasi sebelum pengajuan final |
| FR-AUTH-002 | P0 | Masuk dan keluar | Sesi aman dan berakhir ketika keluar |
| FR-AUTH-003 | P0 | Hak akses berbasis peran | Pemilik, admin, dan superadmin memiliki izin berbeda |
| FR-AUTH-004 | P0 | Pemulihan akun | Token/kode terbatas waktu dan sekali pakai |
| FR-AUTH-005 | P0 | Proteksi rute dashboard | Pengguna tanpa peran sesuai tidak dapat membuka data |
| FR-AUTH-006 | P1 | Pengelolaan sesi | Pengguna dapat mencabut sesi lain |

## Kebutuhan pemilik UMKM

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-OWN-001 | P0 | Membuat pengajuan UMKM | Formulir lima tahap dapat disimpan sebagai draf |
| FR-OWN-002 | P0 | Mengirim pengajuan | Data wajib tervalidasi sebelum status menunggu verifikasi |
| FR-OWN-003 | P0 | Melihat status | Status dan catatan admin terlihat di dashboard |
| FR-OWN-004 | P0 | Memperbaiki pengajuan | Data dapat diedit dan dikirim ulang |
| FR-OWN-005 | P0 | Mengelola profil | Hanya profil milik/ditugaskan yang dapat diubah |
| FR-OWN-006 | P0 | Mengelola produk | Tambah, edit, tersedia/tidak tersedia, dan arsip |
| FR-OWN-007 | P0 | Mengunggah media | Format, ukuran, dan jumlah file dibatasi |
| FR-OWN-008 | P0 | Mengubah kontak/alamat | Perubahan identitas utama masuk verifikasi ulang |
| FR-OWN-009 | P1 | Kelengkapan profil | Sistem menunjukkan item yang belum lengkap |
| FR-OWN-010 | P1 | Analitik sederhana | Kunjungan dan klik kontak ditampilkan tanpa data pribadi pengunjung |

## Kebutuhan admin

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-ADM-001 | P0 | Melihat antrean verifikasi | Dapat difilter menurut status, tanggal, kategori, dan wilayah |
| FR-ADM-002 | P0 | Meninjau pengajuan | Data, media, dokumen, dan pratinjau publik tersedia |
| FR-ADM-003 | P0 | Menyetujui | Profil berubah aktif dan kejadian dicatat |
| FR-ADM-004 | P0 | Meminta perbaikan | Catatan wajib dan terlihat pemilik |
| FR-ADM-005 | P0 | Menolak | Alasan wajib; data tidak tampil publik |
| FR-ADM-006 | P0 | Mengelola kategori | Tambah, ubah, urutkan, dan nonaktifkan tanpa merusak data lama |
| FR-ADM-007 | P0 | Menangguhkan UMKM | Profil hilang dari publik dan alasan dicatat |
| FR-ADM-008 | P0 | Mendeteksi duplikasi | Tampilkan kandidat berdasarkan nama, kontak, dan alamat |
| FR-ADM-009 | P0 | Audit aktivitas | Aktor, waktu, objek, dan perubahan tersimpan |
| FR-ADM-010 | P1 | Ekspor laporan | Data non-sensitif dapat diekspor oleh peran berwenang |

## Kebutuhan media

- Foto UMKM: sampul dan galeri.
- Foto produk: minimal satu per produk.
- Format awal: JPEG, PNG, dan WebP.
- Sistem menghasilkan ukuran turunan/thumbnail.
- File diberi nama internal unik; nama file pengguna tidak dipercaya sebagai identitas.
- Metadata sensitif gambar, jika ada, dihapus saat pemrosesan.
- Dokumen legalitas disimpan privat dan menggunakan izin terpisah dari foto publik.

## Pencarian dan pengurutan

Pencarian minimal mencakup:

- nama UMKM;
- nama produk;
- kategori;
- deskripsi ringkas;
- wilayah/dusun.

Urutan default direkomendasikan:

1. UMKM pilihan yang relevan.
2. Kesesuaian pencarian.
3. Profil terverifikasi dan lengkap.
4. Tanggal pembaruan terbaru.

Jangan menyebut urutan sebagai “terpopuler” tanpa data popularitas yang sah.

## Notifikasi

### P0

- Pengajuan berhasil dikirim.
- Pengajuan disetujui.
- Perbaikan diminta.
- Pengajuan ditolak.
- UMKM ditangguhkan.
- Kontak/alamat utama menunggu verifikasi ulang.

### Kanal

Mulai dengan notifikasi dalam aplikasi dan email/kanal yang tersedia. WhatsApp otomatis hanya digunakan setelah izin, biaya, dan integrasi resmi disetujui.

## Non-functional requirements

- Antarmuka responsif mulai lebar 320 px.
- Fungsi inti dapat digunakan pada koneksi lambat.
- Tombol utama memiliki area sentuh minimal 44 × 44 CSS px.
- Konten publik dapat diindeks mesin pencari.
- Setiap halaman detail memiliki judul, deskripsi, dan social preview sesuai record.
- Kegagalan layanan eksternal tidak boleh menghapus data formulir pengguna.
- Semua operasi perubahan data sensitif tercatat.

## Definition of MVP complete

MVP selesai ketika seluruh kebutuhan P0 lulus kriteria pada `09-quality-security-acceptance.md`, data contoh telah diganti data terverifikasi, dan prosedur admin serta privasi telah disetujui pemilik produk.

