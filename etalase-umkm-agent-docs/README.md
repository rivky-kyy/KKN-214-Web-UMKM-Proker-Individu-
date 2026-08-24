---
doc_id: README
title: Panduan Dokumentasi Etalase UMKM Desa
version: 1.1.0
status: active
last_updated: 2026-08-22
language: id-ID
canonical_for: indeks_dokumentasi
---

# Dokumentasi Etalase UMKM Desa

Paket ini adalah sumber acuan untuk merancang, membangun, menguji, dan memperbarui website **Etalase UMKM Desa**. Produk ini merupakan katalog digital multi-UMKM: pengunjung memilih UMKM, melihat produk yang dijual, lalu menghubungi penjual melalui WhatsApp, telepon, atau lokasi usaha. Versi awal tidak menyediakan keranjang, pembayaran, pengiriman, atau pelacakan pesanan.

## Cara menggunakan dokumentasi

### Untuk manusia

1. Baca `01-product-concept.md` untuk memahami tujuan dan batas produk.
2. Baca `02-sitemap-and-user-flows.md` dan `03-wireframes-and-page-specs.md` untuk memahami struktur pengalaman.
3. Gunakan `04-product-requirements.md` sebagai daftar fitur yang harus dibangun.
4. Gunakan dokumen UI, aturan bisnis, arsitektur, dan model data sebagai acuan implementasi.

### Untuk agen AI

1. Gunakan `00-MASTER-PROMPT.md` sebagai prompt operasional lengkap.
2. Baca `RAG-KNOWLEDGE-BASE.md` terlebih dahulu.
3. Ikuti `10-agent-instructions.md` tanpa melewati langkah validasi.
4. Ambil dokumen tambahan berdasarkan jenis perubahan yang diminta.
5. Setelah perubahan selesai, perbarui dokumen kanonis yang terdampak dan `CHANGELOG.md`.

## Peta dokumen

| Dokumen | Fungsi utama | Dibaca ketika |
|---|---|---|
| `00-MASTER-PROMPT.md` | Prompt lengkap untuk agen pembangun website | Saat memulai agen/proyek baru |
| `01-product-concept.md` | Visi, pengguna, nilai, ruang lingkup | Tujuan atau ruang lingkup berubah |
| `02-sitemap-and-user-flows.md` | Struktur halaman dan alur pengguna | Rute, navigasi, atau alur berubah |
| `03-wireframes-and-page-specs.md` | Susunan setiap halaman | Layout atau komponen halaman berubah |
| `04-product-requirements.md` | Kebutuhan fungsional dan prioritas | Menambah atau mengubah fitur |
| `05-ui-design-system.md` | Warna, tipografi, komponen, responsivitas | Mengubah tampilan atau interaksi |
| `06-business-rules.md` | Hak akses, status, verifikasi, moderasi | Mengubah proses bisnis |
| `07-technical-architecture.md` | Arsitektur aplikasi dan batas teknis | Mengubah stack, modul, hosting, integrasi |
| `08-data-model-and-api.md` | Entitas, relasi, validasi, kontrak API | Mengubah database atau endpoint |
| `09-quality-security-acceptance.md` | Pengujian, keamanan, aksesibilitas, DoD | Sebelum menyatakan pekerjaan selesai |
| `10-agent-instructions.md` | SOP kerja agen AI | Wajib untuk setiap tugas agen |
| `RAG-KNOWLEDGE-BASE.md` | Router konteks dan sumber kebenaran | Wajib dibaca pertama oleh agen |
| `CHANGELOG.md` | Riwayat perubahan | Wajib diperbarui setiap perubahan material |

## Status produk saat dokumentasi dibuat

Tampilan high-fidelity sudah memiliki halaman contoh berikut:

- `/` — Beranda
- `/jelajahi` — Pencarian dan filter UMKM
- `/umkm/[slug]` — Detail UMKM dan katalog produk
- `/produk/[slug]` — Detail produk
- `/daftar` — Formulir pendaftaran lima tahap
- `/dashboard/pemilik` — Prototipe dashboard pemilik
- `/dashboard/admin` — Prototipe dashboard admin

Data masih berupa data contoh lokal. Penyimpanan permanen, autentikasi aplikasi, unggah media, verifikasi nyata, dan audit log belum menjadi fitur aktif.

## Prinsip yang tidak boleh berubah tanpa keputusan produk

- Website melayani lebih dari satu UMKM.
- Pengunjung dapat menjelajah tanpa akun.
- Produk selalu terhubung kepada satu UMKM.
- Versi awal mengarahkan transaksi ke komunikasi langsung dengan penjual.
- UMKM baru tidak boleh terbit sebelum diverifikasi admin.
- Pemilik hanya boleh mengelola data UMKM yang dimilikinya.
- Pengalaman mobile menjadi prioritas utama.
- Data privat dan dokumen legalitas tidak boleh ditampilkan kepada publik.

## Istilah baku

| Istilah | Arti |
|---|---|
| UMKM | Unit usaha yang memiliki profil dan katalog produk |
| Pemilik | Pengguna yang diberi hak mengelola satu atau beberapa UMKM |
| Admin desa | Pengguna yang memverifikasi dan memoderasi data |
| Etalase | Halaman publik milik satu UMKM |
| Produk | Barang atau jasa yang ditampilkan oleh UMKM |
| Pengajuan | Data UMKM yang dikirim untuk diverifikasi |
| Terbit | Status data yang dapat dilihat pengunjung |
