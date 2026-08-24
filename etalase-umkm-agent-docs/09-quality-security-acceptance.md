---
doc_id: QUALITY-SECURITY
title: Kualitas, Keamanan, dan Kriteria Penerimaan
version: 1.0.0
status: active
last_updated: 2026-08-22
canonical_for: test_strategy_security_accessibility_performance_dan_definition_of_done
update_when: risiko_target_kualitas_kriteria_penerimaan_atau_proses_rilis_berubah
---

# Kualitas, Keamanan, dan Kriteria Penerimaan

## Strategi pengujian

### Unit test

- Normalisasi nama, telepon, harga, dan slug.
- Validasi status dan transisi.
- Pemeriksaan kepemilikan/izin.
- Serializer publik yang membuang field privat.
- Pembentukan pesan WhatsApp.

### Integration test

- Membuat draf dan mengirim pengajuan.
- Admin menyetujui/meminta perbaikan/menolak.
- Pemilik tidak dapat mengubah UMKM lain.
- Produk UMKM nonaktif tidak muncul publik.
- Upload media dan metadata database konsisten.
- Audit log tercipta bersama transaksi bisnis.

### End-to-end test

1. Pengunjung mencari UMKM dan menghubungi penjual.
2. Pemilik mendaftar, menyimpan draf, dan mengirim pengajuan.
3. Admin meminta perbaikan; pemilik mengirim ulang; admin menyetujui.
4. Pemilik menambah produk dan memperbarui ketersediaan.
5. Admin menangguhkan UMKM dan profil hilang dari publik.

## Kriteria penerimaan publik

- Beranda menampilkan pencarian dan minimal satu hasil/arah ke hasil.
- Pencarian menemukan nama UMKM serta produk.
- Filter kategori dan lokasi dapat digabungkan.
- Empty state menawarkan tindakan pemulihan.
- Detail UMKM hanya berisi field publik.
- CTA WhatsApp membawa nama UMKM/produk yang benar.
- Detail produk memiliki tautan kembali ke etalase.
- Halaman tidak menampilkan tombol checkout/pembayaran.
- Metadata title, description, dan social image sesuai record.

## Kriteria penerimaan pemilik

- Pengguna tanpa sesi tidak dapat membuka data privat.
- Pengguna tidak dapat mengakses ID UMKM yang tidak dimiliki.
- Draf tersimpan ketika berpindah langkah atau sesi terganggu.
- Field wajib divalidasi pada client dan server.
- Catatan admin tampil lengkap.
- Perubahan identitas utama tidak langsung terbit.
- Produk dapat diarsipkan tanpa menghapus audit.

## Kriteria penerimaan admin

- Antrean hanya dapat dibuka peran berwenang.
- Admin melihat versi pengajuan yang sedang diputuskan.
- Catatan wajib untuk perbaikan, penolakan, dan penangguhan.
- Keputusan ganda terhadap versi lama ditolak dengan pesan konflik.
- Semua keputusan mencatat aktor dan waktu.
- Dokumen privat tidak memiliki URL publik permanen.

## Keamanan

### Autentikasi dan sesi

- Cookie sesi aman, `HttpOnly`, dan memiliki kebijakan `SameSite` sesuai alur.
- Token pemulihan terbatas waktu, sekali pakai, dan disimpan secara aman.
- Batasi percobaan login dan pemulihan.
- Regenerasi sesi setelah autentikasi/perubahan hak.

### Otorisasi

- Pemeriksaan dilakukan server-side pada setiap operasi tulis.
- Gunakan relasi ownership, bukan ID dari client, sebagai dasar izin.
- Admin scope wilayah jika sistem memiliki banyak desa.
- Superadmin tidak digunakan untuk aktivitas harian.

### Input dan output

- Validasi schema dan allowlist field.
- Escape/sanitasi konten sesuai konteks render.
- Gunakan parameterized query/ORM.
- Jangan mempercayai MIME atau nama file dari client.
- Hindari menampilkan pesan error internal.

### Upload

- Batas ukuran, jumlah, dan tipe.
- Nama penyimpanan dihasilkan server.
- Dokumen privat disimpan terpisah.
- Hapus metadata sensitif gambar bila diperlukan.
- Pertimbangkan pemindaian file sebelum produksi.

### Operasional

- Rahasia tidak masuk repository.
- Audit log append-only melalui aplikasi normal.
- Backup dan restore diuji.
- Dependency dipantau dan diperbarui secara terencana.
- Log tidak menyimpan kata sandi, token, dokumen, atau isi pribadi berlebihan.

## Aksesibilitas

Target internal: WCAG 2.2 Level AA, dengan area sentuh utama 44 × 44 px bila memungkinkan.

Checklist:

- `lang="id"` pada dokumen.
- Heading berurutan.
- Landmark header/nav/main/footer.
- Link dan tombol memiliki nama yang jelas.
- Focus visible.
- Form label dan error terasosiasi.
- Status dinamis diumumkan dengan benar.
- Kontras memadai.
- Zoom 200% tidak memotong fungsi.
- Tidak ada scroll horizontal halaman pada lebar 320 px.
- Semua alur dapat dilakukan tanpa mouse.
- Reduced motion dihormati.

## Target performa

Target lapangan pada perangkat mobile kelas menengah:

- LCP ≤ 2,5 detik.
- CLS ≤ 0,1.
- INP ≤ 200 ms.
- Gambar hero memiliki ukuran tepat dan tidak menggeser layout.
- Katalog menggunakan pagination/load more.
- JavaScript client dibatasi pada fitur interaktif.

Angka adalah target produk dan harus diukur pada build produksi, bukan diasumsikan dari development.

## SEO dan metadata

- Satu H1 per halaman utama.
- Slug manusiawi dan stabil.
- Canonical URL jika terdapat variasi query.
- Detail UMKM dan produk memiliki metadata record-specific.
- Gambar social preview tidak salah UMKM.
- Data terstruktur lokal dapat ditambahkan setelah field resmi stabil.
- Halaman privat/dashboard tidak diindeks.

## Kompatibilitas

Uji minimal:

- Chrome/Chromium modern.
- Safari mobile modern.
- Firefox modern.
- Android mobile umum.
- Keyboard-only desktop.

## Checklist rilis

- [ ] Semua test wajib lulus.
- [ ] Tidak ada data contoh yang diklaim sebagai data nyata.
- [ ] Migration sudah ditinjau.
- [ ] Hak akses diuji negatif dan positif.
- [ ] Upload publik dan privat diuji.
- [ ] Metadata diperiksa pada Beranda dan minimal dua halaman detail.
- [ ] Mobile 320/375 px dan desktop diperiksa.
- [ ] Empty/error/success state tersedia.
- [ ] Backup/restore atau rencana pemulihan tersedia.
- [ ] Dokumen kanonis dan changelog diperbarui.

## Definition of Done untuk setiap perubahan

Sebuah perubahan selesai hanya jika:

1. kebutuhan dan dampaknya jelas;
2. implementasi tidak melanggar invariant produk;
3. test terkait ditambah atau diperbarui;
4. validasi relevan lulus;
5. aksesibilitas dan mobile diperiksa;
6. keamanan/privasi ditinjau bila menyentuh data;
7. dokumen kanonis diperbarui;
8. `RAG-KNOWLEDGE-BASE.md` diperbarui jika arah/status berubah;
9. `CHANGELOG.md` memiliki entri;
10. asumsi atau pekerjaan tersisa dinyatakan secara eksplisit.

