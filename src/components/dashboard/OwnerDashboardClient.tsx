"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatRupiah, formatDateIndo, formatThousandSeparator } from "@/lib/utils/format";
import {
  addProductAction,
  updateProductAction,
  deleteProductAction,
  updateProductAvailabilityAction,
  updateBusinessHoursAction,
  updateUmkmProfileAction,
  DayScheduleInput,
} from "@/domain/umkm/owner-actions";
import { uploadCoverImageAction } from "@/domain/media/upload-actions";
import { LogoutButton } from "@/components/common/LogoutButton";
import { ImageUploadPicker } from "@/components/common/ImageUploadPicker";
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
  Pencil,
  Trash2,
  Calendar,
  Settings,
  Loader2,
  Camera,
} from "lucide-react";

const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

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
  categories?: any[];
  businessHours?: any[];
}

export function OwnerDashboardClient({
  user,
  umkm,
  products = [],
  submissions = [],
  categories = [],
  businessHours = [],
}: OwnerDashboardClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Modal Tambah Produk
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalPrice, setModalPrice] = useState("15.000");

  // Modal Edit Produk
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [editPriceDisplay, setEditPriceDisplay] = useState("");

  // Modal Jam Operasional
  const [showHoursModal, setShowHoursModal] = useState(false);

  // Inisialisasi State Jam Operasional (7 Hari: Senin=1 .. Sabtu=6, Minggu=0)
  const initialHours: DayScheduleInput[] = [1, 2, 3, 4, 5, 6, 0].map((day) => {
    const existing = businessHours.find((h) => Number(h.dayOfWeek) === day);
    if (existing) {
      return {
        dayOfWeek: day,
        opensAt: existing.opensAt,
        closesAt: existing.closesAt,
        isClosed: !!existing.isClosed,
      };
    }
    return {
      dayOfWeek: day,
      opensAt: day === 0 ? null : "08:00",
      closesAt: day === 0 ? null : "17:00",
      isClosed: day === 0,
    };
  });

  const [hoursState, setHoursState] = useState<DayScheduleInput[]>(initialHours);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState("");
  const [addProductImage, setAddProductImage] = useState("");
  const [editProductImage, setEditProductImage] = useState("");
  const [productToDelete, setProductToDelete] = useState<any | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState<string | null>(null);

  // State Modal Edit Profil Usaha
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileCoverImage, setProfileCoverImage] = useState(umkm?.coverImage || "");
  const [profileSummary, setProfileSummary] = useState(umkm?.summary || "");
  const [profileDescription, setProfileDescription] = useState(umkm?.description || "");
  const [profileError, setProfileError] = useState("");

  // Handler Simpan Profil UMKM & Foto Sampul
  const handleSaveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!umkm) return;

    setIsSubmitting(true);
    setProfileError("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await updateUmkmProfileAction(formData);
        if (res?.error) {
          setProfileError(res.error);
          setIsSubmitting(false);
        } else {
          await router.refresh();
          setShowProfileModal(false);
          setIsSubmitting(false);
          if (umkm) {
            umkm.coverImage = profileCoverImage;
            umkm.summary = profileSummary;
            umkm.description = profileDescription;
          }
          alert("Profil usaha dan foto sampul berhasil diperbarui!");
        }
      } catch (err: any) {
        setProfileError(err?.message || "Terjadi kesalahan sistem saat menyimpan profil.");
        setIsSubmitting(false);
      }
    });
  };

  // Handler Tambah Produk
  const handleAddProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setModalError("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await addProductAction(formData);
        if (res?.error) {
          setModalError(res.error);
          setIsSubmitting(false);
        } else {
          await router.refresh();
          setShowAddModal(false);
          setModalPrice("15.000");
          setAddProductImage("");
          setIsSubmitting(false);
        }
      } catch (err: any) {
        setModalError(err?.message || "Gagal menyimpan produk baru.");
        setIsSubmitting(false);
      }
    });
  };

  // Handler Buka Modal Edit Produk
  const handleOpenEditProduct = (prod: any) => {
    setEditingProduct(prod);
    setEditPriceDisplay(
      prod.priceAmount ? formatThousandSeparator(prod.priceAmount) : ""
    );
    setEditProductImage(prod.imageUrl || "");
    setModalError("");
  };

  // Handler Simpan Edit Produk
  const handleSaveEditProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingProduct || !umkm) return;

    setIsSubmitting(true);
    setModalError("");
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await updateProductAction(formData);
        if (res?.error) {
          setModalError(res.error);
          setIsSubmitting(false);
        } else {
          await router.refresh();
          setEditingProduct(null);
          setEditProductImage("");
          setIsSubmitting(false);
        }
      } catch (err: any) {
        setModalError(err?.message || "Gagal memperbarui rincian produk.");
        setIsSubmitting(false);
      }
    });
  };

  // Handler Konfirmasi Hapus Produk Modern
  const handleConfirmDeleteProduct = async () => {
    if (!productToDelete || !umkm) return;
    setIsSubmitting(true);
    setDeleteError("");

    startTransition(async () => {
      try {
        const res = await deleteProductAction(productToDelete.id, umkm.id);
        if (res?.error) {
          setDeleteError(res.error);
          setIsSubmitting(false);
        } else {
          await router.refresh();
          setProductToDelete(null);
          setIsSubmitting(false);
        }
      } catch (err: any) {
        setDeleteError(err?.message || "Gagal menghapus produk.");
        setIsSubmitting(false);
      }
    });
  };

  // Handler Cepat Update Status Ketersediaan
  const handleUpdateAvailability = async (
    productId: string,
    avail: "available" | "unavailable" | "preorder"
  ) => {
    if (!umkm) return;
    setUpdatingAvailabilityId(productId);
    startTransition(async () => {
      try {
        await updateProductAvailabilityAction(productId, umkm.id, avail);
        await router.refresh();
      } finally {
        setUpdatingAvailabilityId(null);
      }
    });
  };

  // Handler Simpan Jam Operasional
  const handleSaveHours = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!umkm) return;

    setIsSubmitting(true);
    setModalError("");

    startTransition(async () => {
      try {
        const res = await updateBusinessHoursAction(umkm.id, hoursState);
        if (res?.error) {
          setModalError(res.error);
          setIsSubmitting(false);
        } else {
          await router.refresh();
          setShowHoursModal(false);
          setIsSubmitting(false);
          alert("Jadwal jam operasional usaha berhasil diperbarui!");
        }
      } catch (err: any) {
        setModalError(err?.message || "Gagal memperbarui jam operasional.");
        setIsSubmitting(false);
      }
    });
  };

  // Preset Cepat Jam Operasional
  const applyPreset = (type: "all-week" | "mon-sat" | "mon-fri") => {
    if (type === "all-week") {
      setHoursState(
        [1, 2, 3, 4, 5, 6, 0].map((d) => ({
          dayOfWeek: d,
          opensAt: "08:00",
          closesAt: "20:00",
          isClosed: false,
        }))
      );
    } else if (type === "mon-sat") {
      setHoursState(
        [1, 2, 3, 4, 5, 6, 0].map((d) => ({
          dayOfWeek: d,
          opensAt: d === 0 ? null : "08:00",
          closesAt: d === 0 ? null : "17:00",
          isClosed: d === 0,
        }))
      );
    } else if (type === "mon-fri") {
      setHoursState(
        [1, 2, 3, 4, 5, 6, 0].map((d) => ({
          dayOfWeek: d,
          opensAt: d === 0 || d === 6 ? null : "08:00",
          closesAt: d === 0 || d === 6 ? null : "17:00",
          isClosed: d === 0 || d === 6,
        }))
      );
    }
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

            <LogoutButton hideTextOnMobile={true} />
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
                Catatan dari Admin:{" "}
                <em>
                  "{pendingSubmission.adminNote ||
                    "Mohon periksa kembali data profil atau foto produk Anda."}"
                </em>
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
              Kelola produk, edit harga, atau perbarui ketersediaan stok.
            </p>
          </div>

          {/* Profil UMKM Terdaftar & Tombol Kelola Profil */}
          <div className="bg-white p-6 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#53707B]">
                Nama Usaha Terdaftar
              </span>

              <div className="flex items-center gap-3">
                {umkm?.coverImage && (
                  <div className="relative w-12 h-12 rounded-xl bg-[#E6F7FA] overflow-hidden shrink-0 border border-[#D8E5EB]">
                    <Image
                      src={umkm.coverImage}
                      alt={umkm.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold text-[#00414F] truncate">
                    {umkm ? umkm.name : "Belum terbit"}
                  </h3>
                  <p className="text-xs text-[#53707B] truncate">
                    {umkm ? umkm.summary : "Silakan kirimkan pengajuan pendaftaran."}
                  </p>
                </div>
              </div>
            </div>

            {umkm && (
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileCoverImage(umkm?.coverImage || "");
                    setProfileSummary(umkm?.summary || "");
                    setProfileDescription(umkm?.description || "");
                    setProfileError("");
                    setShowProfileModal(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E6F7FA] hover:bg-[#D8E5EB] text-[#006A82] text-xs font-bold border border-[#008BA9]/20 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5 text-[#008BA9]" />
                  <span>Edit Profil & Foto Toko</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowHoursModal(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7FAFC] hover:bg-[#E6F7FA] text-[#006A82] text-xs font-bold border border-[#D8E5EB] transition-colors shrink-0"
                  title="Atur Jam Operasional"
                >
                  <Clock className="w-3.5 h-3.5 text-[#008BA9]" />
                  <span className="hidden lg:inline">Jam Buka</span>
                </button>
              </div>
            )}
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
                  Klik tombol Edit untuk mengubah harga/nama, atau ubah ketersediaan stok langsung.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHoursModal(true)}
                  className="hidden sm:inline-flex items-center gap-2 bg-[#F7FAFC] hover:bg-[#E6F7FA] text-[#00414F] px-4 py-3 rounded-2xl text-xs font-bold border border-[#D8E5EB] transition-colors"
                >
                  <Clock className="w-4 h-4 text-[#008BA9]" />
                  <span>Jam Buka Toko</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center justify-center gap-2 bg-[#008BA9] hover:bg-[#006A82] text-white px-5 py-3 rounded-2xl text-sm font-bold shadow-xs transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Produk Baru</span>
                </button>
              </div>
            </div>

            {/* List Produk */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 rounded-2xl border border-[#D8E5EB] bg-[#FBF7EE] flex gap-4 items-start justify-between"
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
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-base font-bold text-[#0F242A] line-clamp-1">
                          {prod.name}
                        </h4>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenEditProduct(prod)}
                            className="p-1.5 rounded-lg bg-white hover:bg-[#E6F7FA] text-[#008BA9] border border-[#D8E5EB] transition-colors"
                            title="Edit Rincian Produk"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProductToDelete(prod);
                              setDeleteError("");
                            }}
                            className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-[#D8E5EB] transition-colors"
                            title="Hapus Produk"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-extrabold text-[#D08E0D]">
                        {formatRupiah(prod.priceAmount)}
                      </p>
                      <p className="text-xs text-[#53707B] line-clamp-2">
                        {prod.description}
                      </p>

                      {/* Status Selector */}
                      <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-[#53707B] mr-1">Status:</span>
                        {updatingAvailabilityId === prod.id ? (
                          <span className="inline-flex items-center gap-1 text-xs text-[#008BA9] font-medium py-1 px-2">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>Memperbarui...</span>
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={!!updatingAvailabilityId}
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
                              disabled={!!updatingAvailabilityId}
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
                              disabled={!!updatingAvailabilityId}
                              onClick={() => handleUpdateAvailability(prod.id, "preorder")}
                              className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-colors ${
                                prod.availability === "preorder"
                                  ? "bg-amber-600 text-white"
                                  : "bg-white text-[#53707B] border border-[#D8E5EB]"
                              }`}
                            >
                              Pre-Order
                            </button>
                          </>
                        )}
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

      {/* MODAL 1: Tambah Produk Baru */}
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
                  <input type="hidden" name="imageUrl" value={addProductImage} />
                  <ImageUploadPicker
                    label="Foto Produk (Dari Galeri / Kamera HP)"
                    value={addProductImage}
                    onChange={setAddProductImage}
                    helperText="Pilih foto produk langsung dari Galeri HP atau jepret kamera."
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
                    className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Menyimpan Produk...</span>
                      </>
                    ) : (
                      <span>Simpan Produk</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Edit Rincian Produk */}
      {editingProduct && umkm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-lg w-full p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E6F7FA] text-[#008BA9] flex items-center justify-center">
                  <Pencil className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-[#00414F]">
                  Edit Rincian Produk
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
                aria-label="Tutup jendela edit produk"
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
              <form onSubmit={handleSaveEditProduct} className="space-y-4">
                <input type="hidden" name="productId" value={editingProduct.id} />
                <input type="hidden" name="umkmId" value={umkm.id} />

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={editingProduct.name}
                    placeholder="contoh: Keripik Balado Pedas"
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
                      value={editPriceDisplay}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setEditPriceDisplay(raw ? formatThousandSeparator(raw) : "");
                      }}
                      placeholder="contoh: 15.000"
                      className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl pl-10 pr-3 py-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Deskripsi & Komposisi Produk *
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    required
                    defaultValue={editingProduct.description}
                    placeholder="Jelaskan rasa, bahan baku, atau ukuran kemasan..."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <input type="hidden" name="imageUrl" value={editProductImage} />
                  <ImageUploadPicker
                    label="Foto Produk (Dari Galeri / Kamera HP)"
                    value={editProductImage}
                    onChange={setEditProductImage}
                    helperText="Pilih foto baru dari Galeri HP untuk mengganti foto lama."
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Status Ketersediaan
                  </label>
                  <select
                    name="availability"
                    defaultValue={editingProduct.availability || "available"}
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
                    onClick={() => setEditingProduct(null)}
                    className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <span>Simpan Perubahan</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Atur Jam Operasional Toko */}
      {showHoursModal && umkm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-xl w-full p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#FEF7E6] text-[#946200] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#D08E0D]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#00414F]">
                    Atur Jam Operasional Usaha
                  </h3>
                  <p className="text-xs text-[#53707B]">
                    Tentukan jam buka dan hari libur untuk toko Anda.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHoursModal(false)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
                aria-label="Tutup modal jam operasional"
              >
                ✕
              </button>
            </div>

            {/* Quick Presets */}
            <div className="py-3 border-b border-[#D8E5EB] flex items-center gap-2 flex-wrap text-xs font-semibold">
              <span className="text-[#53707B]">Pilihan Cepat:</span>
              <button
                type="button"
                onClick={() => applyPreset("mon-sat")}
                className="px-2.5 py-1 rounded-lg bg-[#F7FAFC] hover:bg-[#E6F7FA] text-[#006A82] border border-[#D8E5EB]"
              >
                Senin - Sabtu (Minggu Libur)
              </button>
              <button
                type="button"
                onClick={() => applyPreset("all-week")}
                className="px-2.5 py-1 rounded-lg bg-[#F7FAFC] hover:bg-[#E6F7FA] text-[#006A82] border border-[#D8E5EB]"
              >
                Setiap Hari Buka
              </button>
              <button
                type="button"
                onClick={() => applyPreset("mon-fri")}
                className="px-2.5 py-1 rounded-lg bg-[#F7FAFC] hover:bg-[#E6F7FA] text-[#006A82] border border-[#D8E5EB]"
              >
                Senin - Jumat
              </button>
            </div>

            {modalError && (
              <div className="p-3 my-2 bg-red-50 text-red-700 text-xs font-semibold rounded-xl shrink-0">
                {modalError}
              </div>
            )}

            {/* Form 7 Hari */}
            <div className="overflow-y-auto pr-1 sm:pr-2 pt-3 flex-1">
              <form onSubmit={handleSaveHours} className="space-y-3">
                {hoursState.map((h, idx) => {
                  const dayName = DAY_NAMES[h.dayOfWeek];
                  return (
                    <div
                      key={h.dayOfWeek}
                      className={`p-3 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        h.isClosed
                          ? "bg-gray-50 border-gray-200 opacity-70"
                          : "bg-[#FBF7EE] border-[#D8E5EB]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!h.isClosed}
                            onChange={(e) => {
                              const next = [...hoursState];
                              next[idx].isClosed = !e.target.checked;
                              if (!next[idx].opensAt) next[idx].opensAt = "08:00";
                              if (!next[idx].closesAt) next[idx].closesAt = "17:00";
                              setHoursState(next);
                            }}
                            className="w-4 h-4 text-[#008BA9] rounded-md focus:ring-0"
                          />
                          <span className="text-xs font-bold text-[#0F242A] min-w-[70px]">
                            {dayName}
                          </span>
                        </label>

                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                            h.isClosed
                              ? "bg-red-100 text-red-700"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {h.isClosed ? "Tutup / Libur" : "Buka"}
                        </span>
                      </div>

                      {!h.isClosed && (
                        <div className="flex items-center gap-2 text-xs">
                          <div className="flex items-center gap-1">
                            <span className="text-[#53707B]">Buka:</span>
                            <input
                              type="time"
                              value={h.opensAt || "08:00"}
                              onChange={(e) => {
                                const next = [...hoursState];
                                next[idx].opensAt = e.target.value;
                                setHoursState(next);
                              }}
                              className="bg-white border border-[#D8E5EB] rounded-lg px-2 py-1 text-xs text-[#0F242A]"
                            />
                          </div>

                          <span className="text-[#53707B]">-</span>

                          <div className="flex items-center gap-1">
                            <span className="text-[#53707B]">Tutup:</span>
                            <input
                              type="time"
                              value={h.closesAt || "17:00"}
                              onChange={(e) => {
                                const next = [...hoursState];
                                next[idx].closesAt = e.target.value;
                                setHoursState(next);
                              }}
                              className="bg-white border border-[#D8E5EB] rounded-lg px-2 py-1 text-xs text-[#0F242A]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="pt-4 border-t border-[#D8E5EB] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHoursModal(false)}
                    className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <span>Simpan Jam Operasional</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Konfirmasi Hapus Produk Modern & Elegan */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-4 flex items-center justify-center animate-in fade-in duration-200">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-md w-full p-6 sm:p-7 shadow-2xl space-y-5">
            {/* Tombol Tutup X */}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setProductToDelete(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-sm transition-colors disabled:opacity-50"
              aria-label="Tutup jendela konfirmasi"
            >
              ✕
            </button>

            {/* Header & Icon */}
            <div className="text-center space-y-2 pt-1">
              <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mx-auto shadow-2xs">
                <Trash2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F242A]">
                Hapus Produk dari Etalase?
              </h3>
              <p className="text-xs text-[#53707B] leading-relaxed max-w-xs mx-auto">
                Produk ini akan dihapus secara permanen dari etalase publik dan tidak dapat dilihat lagi oleh pembeli.
              </p>
            </div>

            {/* Error Message jika ada */}
            {deleteError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            {/* Card Preview Produk yang akan Dihapus */}
            <div className="p-3.5 rounded-2xl bg-[#F7FAFC] border border-[#D8E5EB] flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-xl bg-[#E6F7FA] overflow-hidden shrink-0 border border-[#D8E5EB]">
                <Image
                  src={
                    productToDelete.imageUrl ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80"
                  }
                  alt={productToDelete.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-[#0F242A] truncate">
                  {productToDelete.name}
                </h4>
                <p className="text-xs font-extrabold text-[#D08E0D]">
                  {formatRupiah(productToDelete.priceAmount)}
                </p>
                {productToDelete.description && (
                  <p className="text-[11px] text-[#53707B] truncate">
                    {productToDelete.description}
                  </p>
                )}
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setProductToDelete(null)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#D8E5EB] bg-white hover:bg-[#F7FAFC] text-xs font-bold text-[#0F242A] transition-colors disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmDeleteProduct}
                className="flex-1 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Ya, Hapus Produk</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: Edit Profil & Foto Sampul Toko */}
      {showProfileModal && umkm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center animate-in fade-in duration-200">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-lg w-full p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E6F7FA] text-[#008BA9] flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#00414F]">
                  Edit Profil & Foto Toko
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
                aria-label="Tutup jendela edit profil"
              >
                ✕
              </button>
            </div>

            {profileError && (
              <div className="p-3 my-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl shrink-0 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            <div className="overflow-y-auto pr-1 sm:pr-2 pt-3 flex-1">
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <input type="hidden" name="umkmId" value={umkm.id} />
                <input type="hidden" name="coverImage" value={profileCoverImage} />

                {/* Upload Foto Sampul Toko dari Galeri / Kamera HP */}
                <div className="space-y-1">
                  <ImageUploadPicker
                    label="Foto Sampul / Tempat Usaha (Kamera / Galeri HP)"
                    value={profileCoverImage}
                    onChange={setProfileCoverImage}
                    helperText="Pilih foto warung, spanduk, gerobak, atau tempat usaha Anda dari HP."
                    uploadAction={uploadCoverImageAction}
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nama Usaha *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={umkm.name}
                    placeholder="contoh: Tengkleng Punokawan"
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Ringkasan Singkat Usaha *
                  </label>
                  <input
                    type="text"
                    name="summary"
                    required
                    value={profileSummary}
                    onChange={(e) => setProfileSummary(e.target.value)}
                    placeholder="contoh: Aneka olahan tengkleng kambing empuk bumbu rempah warisan."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Cerita / Deskripsi Lengkap Usaha *
                  </label>
                  <textarea
                    name="description"
                    rows={4}
                    required
                    value={profileDescription}
                    onChange={(e) => setProfileDescription(e.target.value)}
                    placeholder="Jelaskan sejarah usaha, bahan baku pilihan, keunikan rasa..."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                </div>

                <div className="pt-4 border-t border-[#D8E5EB] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowProfileModal(false)}
                    className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <span>Simpan Pembaruan Profil</span>
                    )}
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
