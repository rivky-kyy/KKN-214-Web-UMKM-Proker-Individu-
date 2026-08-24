---
doc_id: SITEMAP-FLOWS
title: Sitemap dan Alur Pengguna
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: struktur_halaman_navigasi_dan_alur
update_when: rute_navigasi_peran_atau_urutan_tugas_berubah
---

# Sitemap dan Alur Pengguna

## Sitemap kanonis

```mermaid
flowchart TD
    A["Beranda /"] --> B["Jelajahi /jelajahi"]
    A --> C["Daftarkan /daftar"]
    A --> D["Tentang /#tentang"]
    A --> E["Masuk"]
    B --> F["Detail UMKM /umkm/:slug"]
    F --> G["Detail produk /produk/:slug"]
    E --> H["Dashboard pemilik"]
    E --> I["Dashboard admin"]
```

## Daftar rute

| Rute | Audiens | Tujuan | Status autentikasi |
|---|---|---|---|
| `/` | Publik | Menemukan UMKM/produk dan memahami layanan | Tidak perlu akun |
| `/jelajahi` | Publik | Mencari, memfilter, dan membandingkan UMKM | Tidak perlu akun |
| `/umkm/[slug]` | Publik | Melihat profil, produk, kontak, dan lokasi | Tidak perlu akun |
| `/produk/[slug]` | Publik | Melihat detail produk dan menghubungi penjual | Tidak perlu akun |
| `/daftar` | Calon pemilik | Mengajukan UMKM secara bertahap | Akun atau verifikasi kontak diperlukan sebelum pengiriman final |
| `/masuk` | Pemilik/admin | Memulai sesi pengguna | Publik sebelum masuk |
| `/dashboard/pemilik` | Pemilik | Mengelola UMKM miliknya | Wajib masuk sebagai pemilik |
| `/dashboard/admin` | Admin | Memverifikasi dan mengelola katalog | Wajib masuk sebagai admin |
| `/dashboard/superadmin` | Superadmin | Mengelola admin dan konfigurasi | Wajib masuk sebagai superadmin; fase implementasi |

## Navigasi publik

### Desktop

- Logo/Etalase → Beranda
- Beranda
- Jelajahi UMKM
- Tentang Program
- Masuk
- Tombol utama: Daftarkan UMKM

### Mobile

Navigasi bawah:

1. Beranda
2. Jelajahi
3. Daftarkan
4. Akun

Pada halaman detail, tombol kontak tetap mudah dijangkau di atas navigasi bawah.

## Alur pengunjung

```mermaid
flowchart TD
    A["Buka Beranda"] --> B["Cari atau pilih kategori"]
    B --> C["Lihat hasil UMKM"]
    C --> D["Buka etalase UMKM"]
    D --> E["Pilih produk"]
    E --> F{"Tertarik?"}
    F -->|Ya| G["WhatsApp, telepon, atau lokasi"]
    F -->|Belum| C
```

### Ketentuan alur

- Tidak ada kewajiban masuk.
- Pencarian harus menemukan nama UMKM dan nama produk.
- Pengunjung selalu dapat kembali ke etalase dari detail produk.
- Tindakan kontak tidak boleh diberi label “checkout” atau “beli sekarang”.

## Alur pendaftaran pemilik

```mermaid
flowchart TD
    A["Buat/verifikasi akun"] --> B["Isi data pemilik"]
    B --> C["Isi profil UMKM"]
    C --> D["Isi lokasi dan kontak"]
    D --> E["Tambahkan produk awal"]
    E --> F["Tinjau pengajuan"]
    F --> G["Kirim ke admin"]
    G --> H{"Keputusan admin"}
    H -->|Disetujui| I["UMKM diterbitkan"]
    H -->|Perbaikan| J["Pemilik memperbaiki"]
    J --> G
    H -->|Ditolak| K["Pengajuan ditutup dengan alasan"]
```

### Ketentuan alur

- Formulir dapat disimpan sebagai draf.
- Pemilik dapat kembali ke langkah sebelumnya tanpa kehilangan data.
- Alasan perbaikan/penolakan harus terlihat.
- Data sensitif tidak muncul pada pratinjau publik.

## Alur admin

1. Admin membuka daftar pengajuan.
2. Admin memeriksa identitas, kontak, alamat, kategori, deskripsi, dan produk awal.
3. Admin mendeteksi kemungkinan data ganda.
4. Admin memilih setujui, minta perbaikan, atau tolak.
5. Sistem mencatat admin, waktu, keputusan, dan catatan.
6. Pemilik menerima status terbaru.

## Alur pembaruan data

| Perubahan | Langsung terbit | Memerlukan verifikasi ulang |
|---|---:|---:|
| Deskripsi minor | Ya, untuk pemilik terverifikasi | Tidak |
| Harga/ketersediaan produk | Ya | Tidak |
| Produk baru | Sesuai kebijakan moderasi | Opsional |
| Nama UMKM | Tidak | Ya |
| Nama pemilik | Tidak | Ya |
| Alamat utama | Tidak | Ya |
| Nomor kontak | Tidak | Ya |
| Dokumen legalitas | Tidak ditampilkan publik | Ya |

## Kondisi alternatif

- Hasil pencarian kosong → tampilkan saran menghapus filter.
- UMKM nonaktif → halaman publik tidak tersedia; admin/pemilik tetap dapat melihat arsip.
- Produk tidak tersedia → detail tetap dapat dilihat tetapi CTA menjelaskan status.
- Nomor WhatsApp tidak valid → sediakan telepon atau informasi lokasi.
- Pengajuan tidak lengkap → jangan izinkan pengiriman final.

