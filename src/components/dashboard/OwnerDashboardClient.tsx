"use client";

import { useState } from "react";
import { formatRupiah, formatDateIndo, formatThousandSeparator } from "@/lib/utils/format";
import { addProductAction, updateProductAvailabilityAction } from "@/domain/umkm/owner-actions";
import { logoutAction } from "@/lib/auth/actions";
import Link from "next/link";
import Image from "next/image";
import {
  Store,
  Package,
  Plus,
  BadgeCheck,
  AlertCircle,
  ExternalLink,
  Clock,
  LogOut,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";

interface OwnerDashboardClientProps {
  user: {
    userId: string;
    fullName: string;
    email?: string | null;
    role: string;
  };
  umkm: any | null;
  products: any[];
  submissions: any[];
}

export function OwnerDashboardClient({
  user,
  umkm,
  products,
  submissions,
}: OwnerDashboardClientProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalPrice, setModalPrice] = useState("15.000");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState("");

  const handleAddProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setModalError("");
    const formData = new FormData(e.currentTarget);
    const res = await addProductAction(formData);
    setIsSubmitting(false);

    if (res?.error) {
      setModalError(res.error);
    } else {
      setShowAddModal(false);
    }
  };

  const handleUpdateAvailability = async (
    productId: string,
    avail: "available" | "unavailable" | "preorder"
  ) => {
    if (!umkm) return;
    await updateProductAvailabilityAction(productId, umkm.id, avail);
  };

  // Cek apakah ada pengajuan yang membutuhkan revisi
  const pendingSubmission = submissions.find(
    (s) => s.status === "pending" || s.status === "needs_revision"
  );

  return (
    <div className="min-h-screen bg-[#FBF7EE] pb-24">
      {/* Top Header Dashboard */}
      <header className="bg-white border-b border-[#D8E5EB] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#006A82] flex items-center justify-center text-white">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold text-[#00414F] leading-tight">
                Dashboard Pemilik UMKM
              </span>
              <span className="block text-xs text-[#53707B]">
                Selamat datang, {user.fullName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {umkm && (
              <Link
                href={`/umkm/${umkm.slug}`}
                target="_blank"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#008BA9] bg-[#E6F7FA] hover:bg-[#D8E5EB] px-3.5 py-2 rounded-xl transition-colors"
              >
                <span>Lihat Etalase Publik</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:bg-red-50 px-3 py-2 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Catatan Perbaikan Admin jika ada */}
        {pendingSubmission?.status === "needs_revision" && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 flex items-start gap-4 shadow-sm">
            <AlertCircle className="w-7 h-7 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-amber-900">
                Pemberitahuan: Admin Desa Meminta Perbaikan Pengajuan
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                Catatan dari Admin: <em>"{pendingSubmission.adminNote || "Mohon periksa kembali data profil atau foto produk Anda."}"</em>
              </p>
            </div>
          </div>
        )}

        {/* Ringkasan Status & Metrik */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {/* Status Verifikasi */}
          <div className="bg-white p-6 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#53707B]">
              Status Etalase Usaha
            </span>
            <div className="flex items-center gap-2">
              {umkm?.status === "active" ? (
                <>
                  <BadgeCheck className="w-6 h-6 text-[#008BA9]" />
                  <span className="text-lg font-extrabold text-[#00414F]">
                    Aktif & Terbit
                  </span>
                </>
              ) : (
                <>
                  <Clock className="w-6 h-6 text-amber-600" />
                  <span className="text-lg font-extrabold text-amber-900">
                    Menunggu Verifikasi
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-[#53707B]">
              {umkm?.status === "active"
                ? "Dapat dilihat oleh seluruh pengunjung website."
                : "Pengajuan sedang ditinjau oleh Admin Desa."}
            </p>
          </div>

          {/* Jumlah Produk Aktif */}
          <div className="bg-white p-6 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#53707B]">
              Produk di Etalase
            </span>
            <div className="flex items-center gap-2">
              <Package className="w-6 h-6 text-[#008BA9]" />
              <span className="text-2xl font-extrabold text-[#00414F]">
                {products.length}
              </span>
              <span className="text-sm text-[#53707B] font-medium">Item Aktif</span>
            </div>
            <p className="text-xs text-[#53707B]">
              Kelola ketersediaan stok atau tambah varian produk baru.
            </p>
          </div>

          {/* Profil UMKM Terdaftar */}
          <div className="bg-white p-6 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#53707B]">
              Nama Usaha Terdaftar
            </span>
            <h3 className="text-lg font-extrabold text-[#00414F] truncate">
              {umkm ? umkm.name : "Belum terbit"}
            </h3>
            <p className="text-xs text-[#53707B] truncate">
              {umkm ? umkm.summary : "Silakan kirimkan pengajuan pendaftaran."}
            </p>
          </div>
        </div>

        {/* Bagian CRUD Produk */}
        {umkm ? (
          <section className="bg-white rounded-3xl border border-[#D8E5EB] shadow-xs p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8E5EB] pb-5">
              <div>
                <h2 className="text-xl font-extrabold text-[#00414F]">
                  Daftar Produk Etalase ({products.length})
                </h2>
                <p className="text-xs sm:text-sm text-[#53707B]">
                  Ubah ketersediaan stok langsung atau tambahkan produk baru.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#008BA9] hover:bg-[#006A82] text-white px-5 py-3 rounded-2xl text-sm font-bold shadow-xs transition-colors self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Produk Baru</span>
              </button>
            </div>

            {/* List Produk */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 rounded-2xl border border-[#D8E5EB] bg-[#FBF7EE] flex gap-4 items-start"
                  >
                    <div className="relative w-20 h-20 rounded-xl bg-[#E6F7FA] overflow-hidden shrink-0">
                      <Image
                        src={
                          prod.imageUrl ||
                          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80"
                        }
                        alt={prod.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-1">
                      <h4 className="text-base font-bold text-[#0F242A] line-clamp-1">
                        {prod.name}
                      </h4>
                      <p className="text-sm font-extrabold text-[#D08E0D]">
                        {formatRupiah(prod.priceAmount)}
                      </p>
                      <p className="text-xs text-[#53707B] line-clamp-2">
                        {prod.description}
                      </p>

                      {/* Status Selector */}
                      <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-[#53707B] mr-1">Status:</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateAvailability(prod.id, "available")}
                          className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-colors ${
                            prod.availability === "available"
                              ? "bg-[#008BA9] text-white"
                              : "bg-white text-[#53707B] border border-[#D8E5EB]"
                          }`}
                        >
                          Tersedia
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateAvailability(prod.id, "unavailable")}
                          className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-colors ${
                            prod.availability === "unavailable"
                              ? "bg-gray-700 text-white"
                              : "bg-white text-[#53707B] border border-[#D8E5EB]"
                          }`}
                        >
                          Habis
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateAvailability(prod.id, "preorder")}
                          className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-colors ${
                            prod.availability === "preorder"
                              ? "bg-amber-600 text-white"
                              : "bg-white text-[#53707B] border border-[#D8E5EB]"
                          }`}
                        >
                          Pre-Order
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-sm text-[#53707B]">
                Belum ada produk. Klik tombol "Tambah Produk Baru" di atas untuk mulai menambahkan produk ke etalase.
              </div>
            )}
          </section>
        ) : (
          <div className="bg-white rounded-3xl border border-[#D8E5EB] p-8 text-center space-y-4">
            <h3 className="text-lg font-bold text-[#00414F]">
              Pengajuan Anda Sedang Ditinjau Admin Desa
            </h3>
            <p className="text-xs sm:text-sm text-[#53707B] max-w-md mx-auto">
              Setelah disetujui, Anda dapat mengelola produk, foto, jam operasional, dan informasi kontak usaha Anda di sini.
            </p>
          </div>
        )}
      </main>

      {/* Modal Tambah Produk Baru */}
      {showAddModal && umkm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-lg w-full p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3 shrink-0">
              <h3 className="text-lg sm:text-xl font-bold text-[#00414F]">
                Tambah Produk Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
                aria-label="Tutup jendela tambah produk"
              >
                ✕
              </button>
            </div>

            {modalError && (
              <div className="p-3 my-2 bg-red-50 text-red-700 text-xs font-semibold rounded-xl shrink-0">
                {modalError}
              </div>
            )}

            <div className="overflow-y-auto pr-1 sm:pr-2 pt-3 flex-1">
              <form onSubmit={handleAddProduct} className="space-y-4">
                <input type="hidden" name="umkmId" value={umkm.id} />

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="contoh: Keripik Balado Pedas Level 3"
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Harga Satuan (Rupiah) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#53707B] pointer-events-none">
                      Rp
                    </span>
                    <input
                      type="text"
                      name="priceAmount"
                      inputMode="numeric"
                      required
                      value={modalPrice}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setModalPrice(raw ? formatThousandSeparator(raw) : "");
                      }}
                      placeholder="contoh: 15.000"
                      className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl pl-10 pr-3 py-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Deskripsi Singkat *
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    required
                    placeholder="Jelaskan rasa, bahan baku, atau ukuran kemasan..."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    URL Foto Produk (Opsional)
                  </label>
                  <input
                    type="url"
                    name="imageUrl"
                    placeholder="https://..."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Status Ketersediaan Awal
                  </label>
                  <select
                    name="availability"
                    defaultValue="available"
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  >
                    <option value="available">Tersedia</option>
                    <option value="unavailable">Habis</option>
                    <option value="preorder">Pre-Order</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-[#D8E5EB] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50"
                  >
                    {isSubmitting ? "Menyimpan..." : "Simpan Produk"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
