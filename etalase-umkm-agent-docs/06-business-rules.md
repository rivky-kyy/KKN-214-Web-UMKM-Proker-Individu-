---
doc_id: BUSINESS-RULES
title: Aturan Bisnis dan Tata Kelola
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: peran_izin_status_verifikasi_dan_moderasi
update_when: proses_persetujuan_izin_status_validasi_atau_kebijakan_data_berubah
---

# Aturan Bisnis dan Tata Kelola

## Peran

### Pengunjung

- Membaca data publik.
- Mencari dan memfilter.
- Menghubungi penjual.
- Tidak dapat mengubah data.

### Pemilik UMKM

- Mengelola UMKM yang dimiliki atau ditugaskan.
- Mengelola produk dan media.
- Melihat status dan catatan admin.
- Tidak dapat menyetujui pengajuan sendiri.

### Admin desa

- Memverifikasi pengajuan dalam wilayah kewenangannya.
- Mengelola kategori dan publikasi.
- Menangguhkan data bermasalah.
- Tidak dapat mengubah peran superadmin.

### Superadmin

- Mengelola admin, konfigurasi, dan kebijakan global.
- Mengakses audit dan pemulihan sesuai prosedur.
- Tidak boleh menghapus audit log melalui antarmuka normal.

## Matriks izin

| Aksi | Publik | Pemilik | Admin | Superadmin |
|---|---:|---:|---:|---:|
| Melihat UMKM terbit | Ya | Ya | Ya | Ya |
| Membuat pengajuan | Tidak | Ya | Ya | Ya |
| Mengedit UMKM milik sendiri | Tidak | Ya | Ya | Ya |
| Mengedit UMKM orang lain | Tidak | Tidak | Ya, dengan audit | Ya, dengan audit |
| Menyetujui pengajuan | Tidak | Tidak | Ya | Ya |
| Mengelola kategori | Tidak | Tidak | Ya | Ya |
| Mengelola akun admin | Tidak | Tidak | Tidak | Ya |
| Melihat dokumen privat | Tidak | Hanya miliknya | Sesuai tugas | Sesuai tugas |

## Status UMKM

| Status | Makna | Tampil publik |
|---|---|---:|
| `draft` | Belum dikirim | Tidak |
| `pending_review` | Menunggu pemeriksaan | Tidak |
| `needs_revision` | Perlu diperbaiki | Tidak |
| `approved` | Disetujui tetapi proses terbit belum selesai | Tidak |
| `active` | Terbit dan dapat ditemukan | Ya |
| `inactive` | Dinonaktifkan pemilik/admin | Tidak |
| `suspended` | Ditangguhkan karena masalah | Tidak |
| `rejected` | Ditolak dengan alasan | Tidak |
| `archived` | Arsip historis | Tidak |

## Status produk

- `draft`
- `active`
- `unavailable`
- `pending_review` bila moderasi produk diterapkan
- `archived`

Produk publik hanya boleh berasal dari UMKM berstatus `active`.

## Transisi pengajuan

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> pending_review: Kirim
    pending_review --> approved: Setujui
    approved --> active: Terbitkan
    pending_review --> needs_revision: Minta perbaikan
    needs_revision --> pending_review: Kirim ulang
    pending_review --> rejected: Tolak
    active --> inactive: Nonaktifkan
    active --> suspended: Tangguhkan
    inactive --> active: Aktifkan kembali
    suspended --> active: Selesaikan masalah
```

## Verifikasi

Admin minimal memeriksa:

- nama UMKM;
- identitas dan hubungan pemohon dengan usaha;
- kategori;
- nomor kontak;
- alamat/wilayah layanan;
- kejelasan deskripsi;
- kesesuaian foto;
- produk awal;
- kemungkinan duplikasi;
- dokumen legalitas jika diwajibkan kebijakan desa.

Catatan wajib ketika:

- meminta perbaikan;
- menolak;
- menangguhkan;
- mengubah data milik pengguna lain.

## Perubahan yang memerlukan pemeriksaan ulang

- Nama UMKM.
- Pemilik/penanggung jawab.
- Nomor kontak utama.
- Alamat utama atau wilayah layanan.
- Dokumen legalitas.
- Perubahan kategori yang mengubah sifat usaha.

Harga, ketersediaan, dan deskripsi produk dapat langsung terbit untuk pemilik terverifikasi, kecuali sistem moderasi diaktifkan.

## Duplikasi

Sistem memberi peringatan, bukan langsung menghapus, ketika terdapat kemiripan pada:

- nama ternormalisasi;
- nomor telepon/WhatsApp;
- alamat;
- pemilik;
- koordinat lokasi.

Keputusan penggabungan harus dilakukan admin dan dicatat.

## Publikasi alamat dan privasi

- Pemilik memilih apakah alamat lengkap boleh ditampilkan.
- Usaha rumahan dapat menampilkan wilayah layanan atau titik umum.
- Nomor kontak yang ditampilkan harus memiliki persetujuan pemilik.
- Dokumen identitas dan legalitas selalu privat.
- Data pemilik tidak otomatis sama dengan data publik UMKM.

## Penghapusan dan arsip

- Gunakan soft delete/arsip untuk UMKM, produk, dan pengajuan.
- Penghapusan permanen hanya melalui kebijakan retensi dan peran berwenang.
- Data yang berhubungan dengan audit tidak boleh hilang saat record diarsipkan.
- Tindakan destruktif memerlukan konfirmasi.

## Audit

Setiap kejadian material mencatat:

- aktor dan perannya;
- waktu;
- jenis tindakan;
- objek dan ID;
- nilai sebelum dan sesudah untuk field penting;
- alasan/catatan;
- sumber tindakan bila relevan.

## Konten yang dilarang

- Informasi palsu atau menyesatkan.
- Kontak tanpa izin pemilik.
- Produk ilegal atau dilarang kebijakan yang berlaku.
- Foto yang melanggar hak atau privasi.
- Konten diskriminatif, berbahaya, atau spam.

Kebijakan konten rinci harus disesuaikan dengan aturan desa dan peraturan yang berlaku sebelum peluncuran.

## SLA yang perlu ditetapkan

- Waktu verifikasi awal.
- Waktu respons perbaikan.
- Lama penangguhan sebelum arsip.
- Frekuensi pengingat pembaruan data.
- Retensi dokumen privat dan audit.

