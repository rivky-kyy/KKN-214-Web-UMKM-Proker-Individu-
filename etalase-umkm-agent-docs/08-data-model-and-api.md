---
doc_id: DATA-MODEL-API
title: Model Data dan Kontrak API
version: 1.1.0
status: active
last_updated: 2026-08-23
canonical_for: entitas_relasi_enum_validasi_dan_endpoint
update_when: field_relasi_status_validasi_endpoint_atau_payload_berubah
---

# Model Data dan Kontrak API

## Konvensi penyimpanan Google Sheets

- ID menggunakan UUID/ULID atau ID platform yang tidak mudah ditebak.
- Waktu disimpan dalam UTC dan ditampilkan sesuai zona pengguna.
- Setiap entitas disimpan pada tab terpisah; header baris pertama adalah kontrak aplikasi.
- Data bisnis memiliki `created_at`, `updated_at`, dan bila perlu `deleted_at`.
- String status menggunakan enum terkontrol.
- Slug unik untuk record publik.
- Field publik dan privat dipisahkan pada serializer/query; spreadsheet tidak pernah diakses langsung oleh browser.
- Aturan unik dan relasi diverifikasi pada server karena Google Sheets tidak memiliki primary key/foreign key bawaan.

## Relasi utama

```mermaid
erDiagram
    USER ||--o{ UMKM_OWNERSHIP : memiliki
    UMKM ||--o{ UMKM_OWNERSHIP : dikelola
    UMKM ||--o{ PRODUCT : menjual
    UMKM ||--o{ SUBMISSION : diajukan
    UMKM ||--o{ MEDIA : memiliki
    PRODUCT ||--o{ MEDIA : memiliki
    USER ||--o{ REVIEW_ACTION : melakukan
    SUBMISSION ||--o{ REVIEW_ACTION : ditinjau
    USER ||--o{ AUDIT_LOG : memicu
```

## Entitas `users`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `full_name` | text | Wajib |
| `email` | text nullable | Unik jika diisi |
| `phone` | text nullable | Dinormalisasi; unik sesuai kebijakan |
| `password_hash` | text nullable | Tidak pernah dikirim ke client |
| `role` | enum | owner/admin/superadmin |
| `status` | enum | pending/active/suspended |
| `email_verified_at` | timestamp nullable | Verifikasi |
| `phone_verified_at` | timestamp nullable | Verifikasi |
| `last_login_at` | timestamp nullable | Audit ringan |

## Entitas `umkm`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `slug` | text | Unik, publik |
| `name` | text | Wajib, 2–120 karakter |
| `normalized_name` | text | Untuk pencarian/duplikasi |
| `primary_category_id` | text | Foreign key |
| `summary` | text | Ringkasan kartu |
| `description` | text | Cerita usaha |
| `status` | enum | Lihat aturan bisnis |
| `verification_status` | enum | unverified/pending/verified/rejected |
| `featured` | boolean | Hanya admin |
| `address_public` | boolean | Persetujuan pemilik |
| `phone_public` | boolean | Persetujuan pemilik |
| `published_at` | timestamp nullable | Saat pertama terbit |
| `last_verified_at` | timestamp nullable | Pemeriksaan terakhir |

## Entitas `umkm_ownerships`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `umkm_id` | text | Foreign key |
| `user_id` | text | Foreign key |
| `ownership_role` | enum | owner/manager |
| `status` | enum | pending/active/revoked |
| `verified_by` | text nullable | Admin verifier |

Unique constraint yang disarankan: `(umkm_id, user_id)`.

## Entitas `locations`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `umkm_id` | text | Foreign key |
| `label` | text | Contoh: Lokasi utama |
| `address_line` | text | Privat/publik sesuai flag |
| `village` | text | Wajib |
| `hamlet` | text nullable | Dusun/wilayah |
| `district` | text nullable | Kecamatan |
| `latitude` | decimal nullable | Validasi rentang |
| `longitude` | decimal nullable | Validasi rentang |
| `service_area` | text nullable | Untuk usaha tanpa alamat publik |
| `is_primary` | boolean | Maksimal satu utama |

## Entitas `contacts`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `umkm_id` | text | Foreign key |
| `type` | enum | whatsapp/phone/email/instagram/etc. |
| `value` | text | Dinormalisasi sesuai tipe |
| `is_public` | boolean | Persetujuan |
| `is_verified` | boolean | Status verifikasi |
| `is_primary` | boolean | Satu utama per tipe |

## Entitas `business_hours`

- `id`
- `umkm_id`
- `day_of_week` (0–6 atau enum konsisten)
- `opens_at` nullable
- `closes_at` nullable
- `is_closed`
- `note` nullable

## Entitas `products`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `umkm_id` | text | Foreign key wajib |
| `slug` | text | Unik dalam scope yang dipilih |
| `name` | text | 2–160 karakter |
| `description` | text | Wajib untuk publik |
| `price_type` | enum | fixed/from/contact |
| `price_amount` | integer nullable | Simpan satuan mata uang terkecil |
| `currency` | text | Default IDR |
| `availability` | enum | available/unavailable/preorder |
| `status` | enum | draft/pending_review/active/archived |
| `featured` | boolean | Sesuai izin |
| `published_at` | timestamp nullable | Publikasi |

## Entitas `product_variants`

- `id`
- `product_id`
- `name`
- `price_delta` atau `price_amount` nullable
- `availability`
- `sort_order`

## Entitas `media`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `owner_type` | enum | umkm/product/submission/document |
| `owner_id` | text | ID record terkait |
| `storage_key` | text | Unik; bukan URL input pengguna |
| `visibility` | enum | public/private |
| `mime_type` | text | Allowlist |
| `size_bytes` | integer | Batas server-side |
| `width`, `height` | integer nullable | Gambar |
| `alt_text` | text nullable | Wajib sebelum foto publik utama |
| `sort_order` | integer | Galeri |
| `status` | enum | pending/active/rejected |

## Entitas `submissions`

| Field | Tipe | Aturan |
|---|---|---|
| `id` | text | Primary key |
| `umkm_id` | text nullable | Null untuk calon UMKM baru |
| `submitted_by` | text | User pemohon |
| `type` | enum | create/update/reactivate |
| `payload_snapshot` | JSON/text | Snapshot versi yang ditinjau |
| `status` | enum | draft/pending/needs_revision/approved/rejected |
| `version` | integer | Optimistic locking |
| `submitted_at` | timestamp nullable | Waktu kirim |

## Entitas `review_actions`

- `id`
- `submission_id`
- `reviewer_id`
- `action` (approve/request_revision/reject)
- `note`
- `submission_version`
- `created_at`

## Entitas `audit_logs`

- `id`
- `actor_user_id` nullable
- `actor_role`
- `action`
- `entity_type`
- `entity_id`
- `before_json` nullable
- `after_json` nullable
- `reason` nullable
- `request_id` nullable
- `created_at`

Audit log bersifat append-only melalui alur normal aplikasi.

## Lookup dan validasi minimum

Adapter memuat tab terkait, menggunakan cache singkat, lalu membuat lookup `Map`/`Set` pada server untuk status, kategori, lokasi, relasi, dan ID. `npm run sheets:check` memeriksa keunikan ID/slug/email, referensi antar-tab, dan JSON pada `payload_snapshot`.

## Kontrak API konseptual

Nama endpoint dapat menyesuaikan framework; perilaku dan izin harus dipertahankan.

### Publik

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/public/umkm` | Daftar aktif, pencarian, filter, pagination |
| GET | `/api/public/umkm/:slug` | Detail publik UMKM |
| GET | `/api/public/products/:slug` | Detail publik produk |
| GET | `/api/public/categories` | Kategori aktif |

Query daftar: `q`, `category`, `location`, `cursor/page`, `limit`, `sort` allowlist.

### Pemilik

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/owner/submissions` | Membuat draf/pengajuan |
| PATCH | `/api/owner/submissions/:id` | Memperbarui draf |
| POST | `/api/owner/submissions/:id/submit` | Kirim untuk review |
| GET | `/api/owner/umkm` | Daftar UMKM yang dikelola |
| PATCH | `/api/owner/umkm/:id` | Mengubah profil sesuai aturan |
| POST | `/api/owner/umkm/:id/products` | Menambah produk |
| PATCH | `/api/owner/products/:id` | Mengubah produk milik sendiri |
| POST | `/api/owner/media/upload-request` | Memulai upload terotorisasi |

### Admin

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/admin/submissions` | Antrean review |
| GET | `/api/admin/submissions/:id` | Detail dan snapshot |
| POST | `/api/admin/submissions/:id/approve` | Menyetujui versi tertentu |
| POST | `/api/admin/submissions/:id/request-revision` | Meminta perbaikan dengan catatan |
| POST | `/api/admin/submissions/:id/reject` | Menolak dengan alasan |
| POST | `/api/admin/umkm/:id/suspend` | Menangguhkan |
| CRUD | `/api/admin/categories` | Mengelola kategori |

## Format respons

### Berhasil

```json
{
  "data": {},
  "meta": { "request_id": "..." }
}
```

### Gagal

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Periksa kembali data yang diisi.",
    "fields": { "name": "Nama UMKM wajib diisi." }
  },
  "meta": { "request_id": "..." }
}
```

Jangan mengirim stack trace, query, token, atau detail internal kepada client.

## Validasi utama

- Semua payload menggunakan allowlist field.
- Slug dibuat server-side dan ditangani ketika konflik.
- Nomor telepon dinormalisasi sebelum perbandingan.
- Harga tidak boleh negatif.
- Koordinat harus berada pada rentang valid.
- Status tidak dapat diubah bebas melalui payload umum.
- Pemilik tidak boleh mengirim `featured`, `verified`, atau role.
- Upload diperiksa MIME sebenarnya, ukuran, dan tipe.
