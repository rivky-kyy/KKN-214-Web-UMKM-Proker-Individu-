---
doc_id: UI-DESIGN-SYSTEM
title: Sistem UI dan UX
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: identitas_visual_komponen_interaksi_dan_responsivitas
update_when: token_visual_komponen_copy_interaksi_atau_breakpoint_berubah
---

# Sistem UI dan UX

## Arah visual

Modern, hangat, tepercaya, dan berakar pada identitas lokal. Tampilan tidak boleh menyerupai dashboard korporat generik pada halaman publik. Foto produk asli menjadi elemen penilaian utama; ornamen lokal digunakan secukupnya.

## Token warna

| Token | Nilai | Penggunaan |
|---|---|---|
| `green-950` | `#123B2A` | Judul, footer, permukaan gelap |
| `green-900` | `#174C36` | CTA area dan latar kuat |
| `green-800` | `#1C6244` | Tombol utama, tautan aktif, badge |
| `green-100` | `#E6F1EA` | Latar status dan kategori |
| `cream` | `#FBF7EE` | Latar hangat dan section alternatif |
| `cream-deep` | `#F2EADB` | Permukaan sekunder |
| `terracotta` | `#BD643F` | Aksen, label, harga |
| `ink` | `#1D2722` | Teks utama |
| `muted` | `#68746E` | Teks sekunder |
| `line` | `#DDE3DF` | Border dan pemisah |
| `white` | `#FFFFFF` | Permukaan utama |
| `danger` | `#B91C1C` | Kesalahan dan tindakan berbahaya |
| `warning` | `#B45309` | Menunggu dan peringatan |

### Aturan warna

- Jangan menggunakan warna sebagai satu-satunya penanda status.
- Pertahankan kontras teks yang memadai.
- Terracotta adalah aksen, bukan warna teks panjang.
- Tombol destruktif hanya merah ketika tindakan benar-benar berisiko.

## Tipografi

Font yang direkomendasikan: **Plus Jakarta Sans**. Gunakan sistem sans-serif sebagai fallback.

| Gaya | Desktop | Mobile | Penggunaan |
|---|---:|---:|---|
| Display | 64–74 px | 38–46 px | Judul hero singkat |
| H1 halaman | 48–56 px | 36–42 px | Judul halaman |
| H2 | 38–48 px | 30–36 px | Judul section |
| H3 | 19–22 px | 18–20 px | Judul kartu/panel |
| Body large | 18 px | 16–17 px | Pengantar |
| Body | 16 px | 16 px | Teks utama |
| Small | 13–14 px | 13–14 px | Metadata |

### Aturan tipografi

- Teks isi tidak boleh lebih kecil dari 16 px pada alur utama.
- Batasi panjang paragraf sekitar 65–75 karakter per baris.
- Gunakan sentence case untuk label dan tombol.
- Gunakan huruf kapital penuh hanya untuk eyebrow pendek.

## Spasi dan grid

Skala utama: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96` px.

- Lebar konten maksimum publik: sekitar 1180–1200 px.
- Margin mobile: 14–20 px.
- Jarak antarkartu desktop: 24–28 px.
- Section publik: 64–96 px vertikal sesuai viewport.

## Bentuk dan elevasi

- Tombol: radius 12–14 px.
- Field: radius 12–14 px.
- Kartu: radius 18–24 px.
- CTA besar: radius 24–30 px.
- Bayangan: lembut, hanya untuk elemen yang perlu terangkat.
- Hindari memberi bayangan kuat kepada semua kartu.

## Komponen inti

### Header

- Logo dan nama.
- Navigasi publik.
- Masuk.
- CTA daftar UMKM.
- Sticky pada desktop; dapat disederhanakan pada mobile.

### Tombol

| Jenis | Penggunaan |
|---|---|
| Primary | Satu tindakan utama dalam konteks |
| Secondary | Alternatif atau tindakan kembali |
| Ghost/text | Navigasi berisiko rendah |
| Destructive | Hapus, tolak, tangguhkan dengan konfirmasi |

Semua tombol penting memiliki tinggi minimal 46–48 px.

### Input

- Label selalu terlihat; placeholder tidak menggantikan label.
- Pesan bantuan berada sebelum error jika diperlukan.
- Error menjelaskan cara memperbaiki.
- Field wajib ditandai secara konsisten.
- Fokus keyboard terlihat jelas.

### Kartu UMKM

- Foto 16:10.
- Badge verifikasi.
- Kategori, nama, ringkasan, lokasi, jumlah produk.
- Seluruh area judul/foto mengarah ke detail.

### Kartu produk

- Foto 1:1.
- Ketersediaan.
- Nama UMKM.
- Nama produk dan harga.
- Hindari menampilkan tombol beli.

### Badge status

- Terverifikasi: ikon centang + teks.
- Menunggu: ikon jam + teks.
- Perlu perbaikan: ikon informasi + teks.
- Ditolak/ditangguhkan: ikon peringatan + teks.

### Tabel dashboard

- Header singkat dan mudah dipindai.
- Tindakan utama terlihat; tindakan lain masuk menu.
- Pada mobile, ubah menjadi kartu atau baris bertingkat.

### Stepper formulir

- Menampilkan langkah aktif dan selesai.
- Nama langkah dapat disingkat pada mobile.
- Data tidak hilang saat kembali.
- Jangan mengandalkan nomor langkah tanpa judul.

## Ikon dan gambar

- Ikon harus satu keluarga visual dan memiliki ketebalan konsisten.
- Ikon dekoratif menggunakan `aria-hidden`.
- Ikon tindakan harus memiliki label terlihat atau nama aksesibel.
- Foto UMKM harus autentik, terang, fokus pada produk, dan bebas watermark.
- Jangan menggunakan foto generik yang menyesatkan tentang produk nyata.
- Gambar wajib memiliki teks alternatif yang menggambarkan fungsi/subjek.

## Microcopy baku

| Hindari | Gunakan |
|---|---|
| Beli sekarang | Tanya produk |
| Checkout | Hubungi penjual |
| Store | Etalase UMKM |
| Merchant | UMKM atau pelaku usaha |
| Submit | Kirim pengajuan |
| Invalid input | Periksa kembali [nama field] |

Nada bahasa: ramah, lugas, membantu, dan tidak terlalu teknis.

## Responsivitas

### Mobile: 320–719 px

- Satu kolom.
- Navigasi bawah.
- CTA kontak sticky.
- Formulir satu kolom.
- Tabel menjadi daftar/kartu.

### Tablet: 720–1023 px

- Dua kolom untuk katalog.
- Sidebar dashboard dapat dipadatkan.
- Formulir satu atau dua kolom.

### Desktop: 1024 px ke atas

- Tiga atau empat kartu sesuai ruang.
- Navigasi header penuh.
- Detail menggunakan konten utama + sidebar informasi.
- Dashboard menggunakan sidebar permanen.

## Aksesibilitas

- Target sentuh utama minimal 44 × 44 CSS px.
- Navigasi dapat digunakan dengan keyboard.
- `focus-visible` tidak boleh dihapus.
- Form memiliki label terasosiasi.
- Heading mengikuti urutan logis.
- Informasi status diumumkan kepada pembaca layar.
- Animasi menghormati `prefers-reduced-motion`.
- Tidak ada konten penting yang hanya muncul saat hover.

## Aturan perubahan desain

Perubahan token atau komponen global harus:

1. diuji pada halaman publik, formulir, dan dashboard;
2. diperiksa pada mobile dan desktop;
3. tidak menurunkan kontras atau ukuran target;
4. dicatat pada dokumen ini dan `CHANGELOG.md`.

