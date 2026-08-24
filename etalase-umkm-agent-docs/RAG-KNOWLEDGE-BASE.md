---
rag_id: etalase-umkm-desa
title: RAG Knowledge Base Etalase UMKM Desa
version: 1.1.0
status: active
last_updated: 2026-08-22
language: id-ID
owners: [product_owner, technical_lead]
entry_point: true
canonical_for: routing_konteks_invariant_status_dan_protokol_pembaruan
---

# RAG Knowledge Base — Etalase UMKM Desa

> **Instruksi sistem proyek:** File ini harus menjadi dokumen pertama yang dibaca agen AI sebelum merencanakan, mengubah, meninjau, atau menguji website.

Untuk menyerahkan proyek kepada agen baru, gunakan `00-MASTER-PROMPT.md` sebagai prompt operasional. Prompt tersebut tetap mewajibkan file RAG ini dibaca pertama sebagai sumber invariant dan routing konteks.

## 1. Identitas produk

- **Nama:** Etalase UMKM Desa
- **Jenis:** Direktori marketplace multi-UMKM
- **Bahasa utama:** Bahasa Indonesia
- **Model interaksi MVP:** Jelajahi UMKM → lihat produk → hubungi penjual
- **Transaksi MVP:** Tidak dikelola oleh website
- **Audiens:** Pengunjung, pemilik UMKM, admin desa, superadmin
- **Prioritas pengalaman:** Mobile-first, ringan, mudah digunakan, dan terverifikasi

## 2. Invariant produk

Invariant tidak boleh diubah tanpa keputusan eksplisit pemilik produk:

1. Website menampung lebih dari satu UMKM.
2. UMKM adalah induk dari produk.
3. Pengunjung dapat menjelajah dan menghubungi penjual tanpa akun.
4. MVP tidak memiliki checkout, pembayaran, kurir, atau pelacakan pesanan.
5. CTA transaksi menggunakan “Tanya produk”, “Hubungi penjual”, “WhatsApp”, “Telepon”, atau “Lihat lokasi”.
6. UMKM baru tidak terbit sebelum verifikasi admin.
7. Pemilik hanya mengelola UMKM yang dimiliki/ditugaskan.
8. Dokumen legalitas dan data sensitif tidak tampil publik.
9. Perubahan identitas utama memerlukan verifikasi ulang.
10. Perubahan material menghasilkan audit log.
11. UI harus responsif mulai 320 px dan dapat digunakan dengan keyboard.
12. Data contoh tidak boleh diklaim sebagai data UMKM nyata.

## 3. Status implementasi

### Sudah tersedia sebagai fitur aktif (FACT)

- **Persistensi Google Sheets:** 14 tab terstruktur diakses server-side melalui service account dan Google Sheets API; kontrak tipe/relasi dijaga oleh adapter aplikasi.
- **Autentikasi & Sesi:** Cookie HttpOnly aman berbasis JWT, password hashing scrypt, role-based authorization (`owner`, `admin`, `superadmin`).
- **Beranda (`/`):** Hero search, chip kategori, UMKM unggulan, produk pilihan, panduan 3 langkah.
- **Katalog Jelajahi (`/jelajahi`):** Pencarian teks nama UMKM/produk, filter dusun, filter kategori, reset filter, dan empty state.
- **Detail UMKM (`/umkm/[slug]`):** Sampul 16:10, identitas, badge verifikasi resmi, jam buka per hari, alamat & kontak, grid produk etalase.
- **Detail Produk (`/produk/[slug]`):** Foto 1:1, status ketersediaan, harga terformat Rupiah, varian, info penjual, tombol WhatsApp dengan template pesan otomatis.
- **Pendaftaran UMKM (`/daftar`):** Formulir 5 tahap dengan draf lokal (`localStorage`), validasi bertahap, dan pengiriman ke antrean admin.
- **Dashboard Pemilik (`/dashboard/pemilik`):** Status verifikasi, penambahan produk baru (modal form), dan toggle ketersediaan (Tersedia/Habis/Pre-Order).
- **Dashboard Admin Desa (`/dashboard/admin`):** Antrean verifikasi pengajuan, modal snapshot viewer, aksi Setujui / Minta Perbaikan / Tolak, fitur Tangguhkan UMKM, dan viewer Audit Trail Log persisten.
- **Desain Responsif & Aksesibilitas:** Mobile-first (320px+), bottom navigation mobile, target sentuh 44px, token warna kanonis, dan font Plus Jakarta Sans.
- **API Publik:** `/api/public/umkm` dan `/api/public/categories`.

### Belum tersedia / Fase Lanjutan (PLAN)

- Penyimpanan media cloud object storage (saat ini menggunakan URL gambar & assets).
- Notifikasi eksternal via WhatsApp API otomatis berbayar (saat ini in-app & direct link).
- Fitur fase pertumbuhan: analitik klik lanjutan, ekspor laporan PDF/Excel desa.

## 4. Sumber kebenaran dan prioritas

| Prioritas | Sumber | Fungsi |
|---:|---|---|
| 1 | Permintaan eksplisit terbaru pemilik produk | Keputusan baru/override yang sah |
| 2 | File RAG ini | Invariant, status, routing, open decisions |
| 3 | Dokumen kanonis bernomor | Detail konsep, UX, bisnis, teknis, data, kualitas |
| 4 | `CHANGELOG.md` | Riwayat keputusan dan perubahan |
| 5 | Kode saat ini | Bukti implementasi aktual |

Kode yang menyimpang dari keputusan kanonis dianggap technical/product debt, bukan otomatis sumber kebenaran baru.

## 5. Router konteks

Gunakan tabel ini untuk retrieval. Jangan memuat seluruh dokumen jika tugas hanya membutuhkan subset, tetapi selalu baca RAG dan instruksi agen.

| Intent/kata kunci | Ambil dokumen |
|---|---|
| visi, sasaran, MVP, fitur masa depan | `01-product-concept.md`, `04-product-requirements.md` |
| halaman, menu, route, navigasi, flow | `02-sitemap-and-user-flows.md`, `03-wireframes-and-page-specs.md` |
| layout, warna, font, card, mobile, UX | `03-wireframes-and-page-specs.md`, `05-ui-design-system.md`, `09-quality-security-acceptance.md` |
| pemilik, admin, verifikasi, status | `04-product-requirements.md`, `06-business-rules.md`, `08-data-model-and-api.md` |
| auth, role, privacy, permission | `06-business-rules.md`, `07-technical-architecture.md`, `08-data-model-and-api.md`, `09-quality-security-acceptance.md` |
| database, schema, migration, API | `07-technical-architecture.md`, `08-data-model-and-api.md`, `09-quality-security-acceptance.md` |
| upload, foto, dokumen | `04-product-requirements.md`, `06-business-rules.md`, `07-technical-architecture.md`, `08-data-model-and-api.md` |
| bug, test, security, performance | Dokumen domain terkait + `09-quality-security-acceptance.md` |
| refactor, stack, deploy, hosting | `07-technical-architecture.md`, `09-quality-security-acceptance.md` |
| update docs, memory, RAG | `README.md`, `10-agent-instructions.md`, file ini, `CHANGELOG.md` |
| memulai agen baru atau membangun dari awal | `00-MASTER-PROMPT.md`, file ini, `10-agent-instructions.md`, lalu seluruh dokumen kanonis |

## 6. Context pack minimum

### Perubahan UI publik

`RAG` + `10-agent-instructions` + `03-wireframes` + `05-ui` + bagian aksesibilitas `09`.

### Fitur pemilik/admin

`RAG` + `10` + `04-product-requirements` + `06-business-rules` + `08-data-model` + `09-quality`.

### Backend/API/database

`RAG` + `10` + `06` + `07` + `08` + `09`.

### Perubahan scope

`RAG` + `01` + `04` + `06` + `CHANGELOG`.

## 7. Ringkasan domain

### Entitas inti

- User
- UMKM
- UMKM ownership
- Category
- Location
- Contact
- Business hours
- Product
- Product variant
- Media
- Submission
- Review action
- Audit log
- Notification

### Status UMKM

`draft`, `pending_review`, `needs_revision`, `approved`, `active`, `inactive`, `suspended`, `rejected`, `archived`.

### Peran

`owner`, `admin`, `superadmin`.

### Rute kanonis

- `/`
- `/jelajahi`
- `/umkm/[slug]`
- `/produk/[slug]`
- `/daftar`
- `/masuk`
- `/dashboard/pemilik`
- `/dashboard/admin`
- `/dashboard/superadmin` (target, belum aktif)

## 8. Protokol perubahan wajib

Setiap perubahan mengikuti urutan:

1. **Retrieve:** baca file RAG, instruksi agen, dan dokumen domain.
2. **Classify:** tentukan jenis perubahan dan prioritas.
3. **Impact:** identifikasi dampak UI, flow, data, izin, API, test, dan docs.
4. **Conflict check:** pastikan tidak melanggar invariant atau keputusan aktif.
5. **Implement:** lakukan perubahan terkecil yang lengkap.
6. **Validate:** jalankan pemeriksaan relevan dan catat hasil faktual.
7. **Synchronize:** perbarui dokumen kanonis yang terdampak.
8. **RAG update:** perbarui status/routing/open decisions jika arah atau keadaan berubah.
9. **Changelog:** tambahkan entri pada `Unreleased`.
10. **Report:** jelaskan hasil, validasi, batasan, dan langkah berikutnya.

Perubahan kode tanpa langkah 7–9 dianggap belum selesai.

## 9. Protokol pembaruan RAG

Perbarui file ini ketika:

- invariant berubah;
- fitur berpindah dari prototipe ke aktif;
- rute ditambah/dihapus;
- peran/status baru dibuat;
- stack atau penyimpanan berubah;
- keputusan terbuka diselesaikan;
- dokumen baru menjadi sumber kanonis;
- nama/path dokumen berubah.

Ketika memperbarui:

1. Ubah `last_updated`.
2. Naikkan `version` sesuai semantic versioning dokumen.
3. Perbarui hanya ringkasan/status/routing; detail tetap di dokumen kanonis.
4. Pastikan tidak ada dua pernyataan yang bertentangan.
5. Tambahkan entri `CHANGELOG.md`.

## 10. Aturan versioning dokumentasi

- **PATCH:** klarifikasi tanpa mengubah perilaku.
- **MINOR:** fitur/keputusan baru yang kompatibel.
- **MAJOR:** perubahan invariant, peran utama, arsitektur pokok, atau model transaksi.

Versi dokumen tidak harus sama dengan versi aplikasi, tetapi changelog harus menjelaskan hubungan perubahan.

## 11. Pembeda fakta, keputusan, asumsi, dan rencana

Gunakan label berikut ketika menambah pengetahuan:

- **FACT:** terbukti pada implementasi atau sumber resmi.
- **DECISION:** telah disetujui pemilik produk.
- **ASSUMPTION:** sementara dan harus divalidasi.
- **PLAN:** belum diimplementasikan.
- **DEPRECATED:** tidak boleh digunakan untuk pekerjaan baru.

Jangan menaikkan ASSUMPTION atau PLAN menjadi FACT tanpa bukti.

## 12. Keputusan terbuka dan statusnya
| ID | Pertanyaan | Status | Dampak |
|---|---|---|---|
| OD-001 | Nama dan logo resmi desa | **Resolved (DECISION)**: Desa Temon Wetan, Kapanewon Temon, Kab. Kulon Progo, DIY | Branding, metadata, header, footer |
| OD-002 | Wilayah/dukuh yang boleh mendaftar | **Resolved (DECISION)**: 7 Dukuh (Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan) | Filter katalog, form pendaftaran, verifikasi admin |
| OD-003 | Metode autentikasi utama | Resolved (FACT): Session Cookie HttpOnly aman berbasis JWT | Auth, UX, dashboard |
| OD-004 | Dokumen wajib untuk verifikasi | Open | Form, storage, privasi |
| OD-005 | SLA verifikasi | Open (Default: 1–3 hari kerja) | Notifikasi dan dashboard |
| OD-006 | Kebijakan publikasi alamat rumah | Resolved (FACT): Opsi privasi `address_public` dikontrol pemilik | Privasi dan model data |
| OD-007 | Kanal notifikasi resmi | Open (Saat ini: In-app & direct link WhatsApp) | Integrasi |
| OD-008 | Hosting/database production final | Resolved (FACT): Next.js App Router + Google Sheets API | Infrastruktur |

Jangan mengunci keputusan terbuka melalui implementasi yang sulit dibalik tanpa konfirmasi.

## 13. Guardrail keamanan dan privasi

- Data privat tidak masuk response publik.
- Izin selalu diperiksa server-side.
- Dokumen legalitas menggunakan storage privat.
- Audit log tidak dapat diedit melalui alur normal.
- Secret tidak boleh disimpan di kode atau dokumen.
- Upload memakai allowlist dan batas ukuran.
- Error publik tidak membocorkan internals.
- Tindakan admin membutuhkan alasan dan audit.

## 14. Kriteria jawaban agen

Jawaban agen setelah pekerjaan harus mencantumkan:

```text
Outcome:
Perubahan utama:
Validasi yang dijalankan:
Dokumentasi yang diperbarui:
Batasan/pekerjaan tersisa:
```

## 15. Prompt bootstrap untuk agen lain

Gunakan instruksi berikut saat menyerahkan proyek:

```text
Baca RAG-KNOWLEDGE-BASE.md terlebih dahulu, kemudian 10-agent-instructions.md.
Klasifikasikan tugas dan ambil dokumen kanonis sesuai Router Konteks.
Jangan melanggar invariant, jangan menganggap prototipe sebagai backend aktif,
dan jangan mengklaim data contoh sebagai data nyata. Setelah implementasi,
jalankan validasi relevan, perbarui dokumen kanonis yang terdampak,
perbarui RAG bila status/arah berubah, dan tambahkan entri CHANGELOG.md.
```
