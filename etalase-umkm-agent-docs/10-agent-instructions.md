---
doc_id: AGENT-INSTRUCTIONS
title: Instruksi Kerja Agen AI
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: prosedur_kerja_agen
update_when: workflow_validasi_repository_atau_kewajiban_dokumentasi_berubah
---

# Instruksi Kerja Agen AI

## Tujuan

Agen harus mempertahankan arah produk, mencegah perubahan yang bertentangan, dan memastikan implementasi serta dokumentasi selalu selaras.

## Urutan wajib sebelum bekerja

1. Baca `RAG-KNOWLEDGE-BASE.md`.
2. Baca `README.md`.
3. Tentukan jenis perubahan.
4. Baca dokumen kanonis sesuai matriks konteks.
5. Periksa implementasi aktual dan perubahan yang belum selesai.
6. Nyatakan asumsi hanya jika informasi benar-benar belum tersedia.

## Matriks konteks

| Jenis tugas | Dokumen wajib |
|---|---|
| Konsep/ruang lingkup | `01`, `04`, `06` |
| Navigasi/rute/alur | `02`, `03`, `04` |
| UI/komponen/responsif | `03`, `05`, `09` |
| Fitur pemilik/admin | `04`, `06`, `08`, `09` |
| Database/API | `06`, `07`, `08`, `09` |
| Auth/izin/privasi | `06`, `07`, `08`, `09` |
| Upload/media | `04`, `06`, `07`, `08`, `09` |
| Deployment/performa | `07`, `09` |
| Perubahan dokumentasi | `README`, `RAG`, dokumen target, `CHANGELOG` |

Nomor mengacu pada nama file bernomor dalam folder ini.

## Algoritma kerja

### 1. Klasifikasikan permintaan

Tentukan apakah permintaan berupa:

- perbaikan bug;
- fitur baru;
- perubahan UI;
- perubahan aturan bisnis;
- perubahan data/API;
- perubahan infrastruktur;
- dokumentasi saja.

### 2. Identifikasi dampak

Catat dampak terhadap:

- rute dan alur;
- peran dan izin;
- data/schema;
- UI/responsivitas;
- keamanan/privasi;
- test;
- dokumentasi.

### 3. Lindungi invariant

Jangan mengubah invariant pada RAG tanpa keputusan eksplisit dari pemilik produk. Jika permintaan bertentangan, hentikan perubahan terkait dan jelaskan konflik.

### 4. Implementasikan perubahan terkecil yang lengkap

- Ikuti arsitektur yang sudah ada.
- Hindari dependency baru bila tidak diperlukan.
- Jangan melakukan refactor luas untuk fitur kecil.
- Jangan menyentuh file yang tidak berhubungan.
- Jangan mengganti data pengguna atau perubahan yang sudah ada.

### 5. Validasi

- Jalankan test/lint/typecheck/build yang tersedia dan relevan.
- Uji jalur sukses dan gagal.
- Uji izin negatif untuk operasi terproteksi.
- Periksa mobile serta aksesibilitas pada perubahan UI.
- Jangan mengklaim lulus jika pemeriksaan tidak dijalankan.

### 6. Sinkronkan dokumentasi

Gunakan matriks berikut:

| Jika berubah | Perbarui |
|---|---|
| Visi/scope | `01`, `04`, `RAG`, `CHANGELOG` |
| Rute/alur | `02`, `03`, `RAG`, `CHANGELOG` |
| Layout/UI token | `03`, `05`, `CHANGELOG` |
| Hak/status/moderasi | `06`, `08`, `RAG`, `CHANGELOG` |
| Stack/hosting/integrasi | `07`, `RAG`, `CHANGELOG` |
| Schema/API | `08`, `07` bila perlu, `CHANGELOG` |
| Target/test/security | `09`, `CHANGELOG` |
| Workflow agen | `10`, `RAG`, `CHANGELOG` |

### 7. Laporkan hasil

Laporan akhir agen berisi:

- hasil utama;
- file/fitur yang berubah;
- validasi yang dijalankan;
- dokumentasi yang diperbarui;
- batasan atau langkah berikutnya.

## Aturan dokumentasi

- Ubah `last_updated` ketika isi material berubah.
- Naikkan versi patch untuk klarifikasi/perbaikan kecil.
- Naikkan versi minor untuk fitur atau keputusan baru yang kompatibel.
- Naikkan versi major untuk perubahan arah/invariant.
- Jangan menyalin keputusan yang berbeda ke dua dokumen.
- Dokumen kanonis menjadi sumber detail; RAG menyimpan ringkasan dan routing.
- Tambahkan entri `CHANGELOG.md` untuk setiap perubahan material.

## Larangan

Agen tidak boleh:

- menambahkan pembayaran/checkout ke MVP tanpa keputusan baru;
- mempublikasikan UMKM baru tanpa verifikasi;
- menampilkan dokumen legalitas ke publik;
- mengizinkan pemilik mengubah UMKM lain;
- menganggap data contoh sebagai data nyata;
- menghapus audit atau record secara permanen tanpa kebijakan;
- mengganti stack/hosting secara diam-diam;
- menyimpan rahasia dalam repository;
- mengklaim test atau deployment berhasil tanpa bukti;
- memperbarui kode tanpa memperbarui dokumen terkait.

## Konflik sumber

Prioritas keputusan:

1. Permintaan eksplisit terbaru dari pemilik produk.
2. Invariant dan keputusan aktif di `RAG-KNOWLEDGE-BASE.md`.
3. Dokumen kanonis bernomor.
4. `CHANGELOG.md` untuk konteks historis.
5. Implementasi saat ini sebagai bukti keadaan, bukan otomatis sebagai keputusan produk.

Jika kode dan dokumen berbeda:

1. Jangan langsung memilih salah satu.
2. Periksa changelog dan status implementasi.
3. Pertahankan keamanan dan data.
4. Tanyakan keputusan jika perbedaan memengaruhi perilaku pengguna atau data.

## Format rencana agen

```markdown
Tujuan:
- ...

Dokumen konteks:
- ...

Dampak:
- UI:
- Data/API:
- Izin/privasi:
- Test:
- Dokumentasi:

Implementasi:
1. ...

Validasi:
- ...
```

