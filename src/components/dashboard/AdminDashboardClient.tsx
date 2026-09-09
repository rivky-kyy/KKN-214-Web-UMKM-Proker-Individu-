"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatDateIndo, formatRupiah } from "@/lib/utils/format";
import {
  approveSubmissionAction,
  requestRevisionAction,
  rejectSubmissionAction,
  toggleUmkmStatusAction,
} from "@/domain/moderation/admin-actions";
import {
  createStaffAdminAction,
  toggleStaffStatusAction,
  resetStaffPasswordAction,
  AdminStaffItem,
} from "@/domain/admin-management/actions";
import { LogoutButton } from "@/components/common/LogoutButton";
import { Pagination } from "@/components/common/Pagination";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
  EyeOff,
  LogOut,
  Store,
  FileText,
  User,
  MapPin,
  Phone,
  Package,
  History,
  Search,
  ExternalLink,
  Users,
  UserPlus,
  KeyRound,
  UserCheck,
  UserX,
  Mail,
  Sparkles,
  Loader2,
} from "lucide-react";
import { getHamletLabel } from "@/domain/umkm/hamlets";

interface AdminDashboardClientProps {
  admin: {
    userId: string;
    fullName: string;
    role: string;
  };
  submissions: any[];
  umkmList: any[];
  auditLogs: any[];
  staffList?: AdminStaffItem[];
}

export function AdminDashboardClient({
  admin,
  submissions,
  umkmList,
  auditLogs,
  staffList = [],
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [activeTab, setActiveTab] = useState<"submissions" | "umkm" | "staff" | "audit">("submissions");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedSubmission, setSelectedSubmission] = useState<any | null>(null);
  const [revisionNote, setRevisionNote] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionError, setActionError] = useState("");
  const [processingActionId, setProcessingActionId] = useState<string | null>(null);

  // State untuk Pengelolaan Petugas Desa
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showAddStaffPassword, setShowAddStaffPassword] = useState(false);
  const [staffError, setStaffError] = useState("");
  const [selectedStaffForPassword, setSelectedStaffForPassword] = useState<AdminStaffItem | null>(null);
  const [newStaffPassword, setNewStaffPassword] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);

  // State Paginasi & Limit Baris (15, 30, 50, 100)
  const [pageSize, setPageSize] = useState(15);
  const [pageSubmissions, setPageSubmissions] = useState(1);
  const [pageUmkm, setPageUmkm] = useState(1);
  const [pageStaff, setPageStaff] = useState(1);
  const [pageLogs, setPageLogs] = useState(1);

  // Filtered Submissions
  const filteredSubmissions = submissions.filter((s) => {
    if (filterStatus === "all") return true;
    return s.status === filterStatus;
  });

  const paginatedSubmissions = filteredSubmissions.slice(
    (pageSubmissions - 1) * pageSize,
    pageSubmissions * pageSize
  );
  const paginatedUmkm = umkmList.slice(
    (pageUmkm - 1) * pageSize,
    pageUmkm * pageSize
  );
  const paginatedStaff = staffList.slice(
    (pageStaff - 1) * pageSize,
    pageStaff * pageSize
  );
  const paginatedLogs = auditLogs.slice(
    (pageLogs - 1) * pageSize,
    pageLogs * pageSize
  );

  const pendingCount = submissions.filter((s) => s.status === "pending").length;
  const revisionCount = submissions.filter((s) => s.status === "needs_revision").length;
  const activeUmkmCount = umkmList.filter((u) => u.status === "active").length;

  const handleApprove = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menyetujui dan menerbitkan UMKM ini?")) return;
    setIsProcessing(true);
    setActionError("");

    startTransition(async () => {
      try {
        const res = await approveSubmissionAction(id);
        if (res?.error) {
          setActionError(res.error);
          setIsProcessing(false);
        } else {
          await router.refresh();
          setSelectedSubmission(null);
          setIsProcessing(false);
        }
      } catch (err: any) {
        setActionError(err?.message || "Gagal menyetujui pengajuan.");
        setIsProcessing(false);
      }
    });
  };

  const handleRequestRevision = async (id: string) => {
    if (!revisionNote.trim()) {
      alert("Mohon isi catatan perbaikan terlebih dahulu.");
      return;
    }
    setIsProcessing(true);
    setActionError("");

    startTransition(async () => {
      try {
        const res = await requestRevisionAction(id, revisionNote);
        if (res?.error) {
          setActionError(res.error);
          setIsProcessing(false);
        } else {
          await router.refresh();
          setRevisionNote("");
          setSelectedSubmission(null);
          setIsProcessing(false);
        }
      } catch (err: any) {
        setActionError(err?.message || "Gagal mengirim catatan perbaikan.");
        setIsProcessing(false);
      }
    });
  };

  const handleReject = async (id: string) => {
    if (!rejectReason.trim()) {
      alert("Mohon isi alasan penolakan.");
      return;
    }
    if (!confirm("Apakah Anda yakin ingin menolak pengajuan ini?")) return;
    setIsProcessing(true);
    setActionError("");

    startTransition(async () => {
      try {
        const res = await rejectSubmissionAction(id, rejectReason);
        if (res?.error) {
          setActionError(res.error);
          setIsProcessing(false);
        } else {
          await router.refresh();
          setRejectReason("");
          setSelectedSubmission(null);
          setIsProcessing(false);
        }
      } catch (err: any) {
        setActionError(err?.message || "Gagal menolak pengajuan.");
        setIsProcessing(false);
      }
    });
  };

  const handleToggleSuspend = async (umkmId: string, currentStatus: string) => {
    const targetStatus = currentStatus === "active" ? "suspended" : "active";
    const promptMsg =
      targetStatus === "suspended"
        ? "Tangguhkan UMKM ini? Halaman etalase akan langsung hilang dari katalog publik."
        : "Aktifkan kembali UMKM ini? Halaman etalase akan kembali tayang di katalog publik.";

    const reason = prompt(promptMsg + "\nMasukkan alasan status (wajib):");
    if (!reason || !reason.trim()) {
      alert("Alasan perubahan status wajib diisi.");
      return;
    }

    setIsProcessing(true);
    setProcessingActionId(umkmId);

    startTransition(async () => {
      try {
        const res = await toggleUmkmStatusAction(umkmId, targetStatus as "active" | "suspended");
        if (res?.error) {
          alert(res.error);
        } else {
          await router.refresh();
        }
      } catch (err: any) {
        alert(err?.message || "Gagal memperbarui status UMKM.");
      } finally {
        setIsProcessing(false);
        setProcessingActionId(null);
      }
    });
  };

  // Handler Tambah Petugas Admin Baru
  const handleCreateStaff = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStaffError("");
    setIsProcessing(true);

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const res = await createStaffAdminAction(formData);
        if (res?.error) {
          setStaffError(res.error);
          setIsProcessing(false);
        } else {
          await router.refresh();
          setShowAddStaffModal(false);
          setIsProcessing(false);
          alert("Akun petugas admin desa baru berhasil ditambahkan!");
        }
      } catch (err: any) {
        setStaffError(err?.message || "Gagal menambahkan akun petugas.");
        setIsProcessing(false);
      }
    });
  };

  // Handler Nonaktifkan / Aktifkan Staf
  const handleToggleStaffStatus = async (staff: AdminStaffItem) => {
    const nextStatus = staff.status === "active" ? "suspended" : "active";
    const confirmMsg =
      nextStatus === "suspended"
        ? `Nonaktifkan akun ${staff.fullName}? Petugas ini tidak akan bisa login lagi ke panel admin.`
        : `Aktifkan kembali akun ${staff.fullName}?`;

    if (!confirm(confirmMsg)) return;

    setIsProcessing(true);
    setProcessingActionId(staff.id);

    startTransition(async () => {
      try {
        const res = await toggleStaffStatusAction(staff.id, nextStatus);
        if (res?.error) {
          alert(res.error);
        } else {
          await router.refresh();
        }
      } catch (err: any) {
        alert(err?.message || "Gagal memperbarui status petugas.");
      } finally {
        setIsProcessing(false);
        setProcessingActionId(null);
      }
    });
  };

  // Handler Reset Password Staf
  const handleResetStaffPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedStaffForPassword) return;
    if (!newStaffPassword || newStaffPassword.length < 8) {
      alert("Kata sandi baru minimal 8 karakter.");
      return;
    }

    setIsProcessing(true);

    startTransition(async () => {
      try {
        const res = await resetStaffPasswordAction(selectedStaffForPassword.id, newStaffPassword);
        if (res?.error) {
          alert(res.error);
          setIsProcessing(false);
        } else {
          await router.refresh();
          setSelectedStaffForPassword(null);
          setNewStaffPassword("");
          setIsProcessing(false);
          alert("Kata sandi petugas berhasil diubah!");
        }
      } catch (err: any) {
        alert(err?.message || "Gagal mengubah kata sandi petugas.");
        setIsProcessing(false);
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] flex flex-col">
      {/* Top Navbar Admin */}
      <header className="bg-white border-b border-[#D8E5EB] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#008BA9] text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-[#00414F] leading-tight">
                Panel Moderasi Admin Desa
              </h1>
              <p className="text-xs text-[#53707B]">
                Petugas: <strong>{admin.fullName}</strong> ({admin.role.toUpperCase()})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#008BA9] hover:underline"
            >
              <span>Lihat Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <LogoutButton className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* KPI Cards / Ringkasan Cepat */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#53707B]">Menunggu Review</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#D08E0D]">{pendingCount}</span>
              <Clock className="w-5 h-5 text-[#D08E0D]" />
            </div>
            <p className="text-[11px] text-[#53707B]">Pengajuan baru</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#53707B]">Perlu Perbaikan</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-blue-600">{revisionCount}</span>
              <AlertCircle className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-[11px] text-[#53707B]">Menunggu revisi pemilik</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#53707B]">UMKM Aktif Terbit</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#00BA88]">{activeUmkmCount}</span>
              <CheckCircle2 className="w-5 h-5 text-[#00BA88]" />
            </div>
            <p className="text-[11px] text-[#53707B]">Tayang di katalog</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#53707B]">Petugas Admin Desa</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#00414F]">{staffList.length}</span>
              <Users className="w-5 h-5 text-[#00414F]" />
            </div>
            <p className="text-[11px] text-[#53707B]">Pengelola sistem aktif</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#D8E5EB] pb-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab("submissions")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all shrink-0 ${
              activeTab === "submissions"
                ? "bg-[#00414F] text-white shadow-xs"
                : "bg-white text-[#53707B] hover:bg-[#EDF4F7]"
            }`}
          >
            Antrean Verifikasi ({submissions.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("umkm")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all shrink-0 ${
              activeTab === "umkm"
                ? "bg-[#00414F] text-white shadow-xs"
                : "bg-white text-[#53707B] hover:bg-[#EDF4F7]"
            }`}
          >
            Semua UMKM ({umkmList.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("staff")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "staff"
                ? "bg-[#008BA9] text-white shadow-xs"
                : "bg-white text-[#53707B] hover:bg-[#EDF4F7]"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Kelola Petugas Desa ({staffList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("audit")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all shrink-0 ${
              activeTab === "audit"
                ? "bg-[#00414F] text-white shadow-xs"
                : "bg-white text-[#53707B] hover:bg-[#EDF4F7]"
            }`}
          >
            Audit Trail Logs ({auditLogs.length})
          </button>
        </div>

        {/* TAB 1: ANTREAN VERIFIKASI SUBMISSIONS */}
        {activeTab === "submissions" && (
          <section className="bg-white rounded-3xl border border-[#D8E5EB] shadow-xs p-6 space-y-6">
            {/* Filter status */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E5EB] pb-4">
              <h2 className="text-lg font-bold text-[#00414F]">
                Daftar Pengajuan Masuk
              </h2>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#53707B] mr-1 font-semibold">Filter:</span>
                {[
                  { key: "all", label: "Semua" },
                  { key: "pending", label: "Menunggu Review" },
                  { key: "needs_revision", label: "Perlu Revisi" },
                  { key: "approved", label: "Disetujui" },
                  { key: "rejected", label: "Ditolak" },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setFilterStatus(f.key);
                      setPageSubmissions(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      filterStatus === f.key
                        ? "bg-[#008BA9] text-white"
                        : "bg-[#F7FAFC] text-[#53707B] hover:bg-[#EDF4F7]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-Bar Paginasi di Bagian Atas (Opsi 1) */}
            {filteredSubmissions.length > 0 && (
              <Pagination
                variant="top"
                currentPage={pageSubmissions}
                totalItems={filteredSubmissions.length}
                pageSize={pageSize}
                onPageChange={setPageSubmissions}
                onPageSizeChange={setPageSize}
                itemLabel="pengajuan masuk"
              />
            )}

            {/* List Submissions */}
            {filteredSubmissions.length > 0 ? (
              <div className="space-y-3">
                {paginatedSubmissions.map((sub) => {
                  let payload: any = {};
                  try {
                    payload = JSON.parse(sub.payloadSnapshot);
                  } catch {}

                  const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
                    pending: { label: "Menunggu Verifikasi", bg: "bg-amber-50 border-amber-200", text: "text-amber-800" },
                    needs_revision: { label: "Perlu Perbaikan", bg: "bg-blue-50 border-blue-200", text: "text-blue-800" },
                    approved: { label: "Disetujui", bg: "bg-[#E6F7FA] border-[#008BA9]/30", text: "text-[#00414F]" },
                    rejected: { label: "Ditolak", bg: "bg-red-50 border-red-200", text: "text-red-800" },
                  };

                  const currentSt = statusConfig[sub.status] || statusConfig.pending;

                  return (
                    <div
                      key={sub.id}
                      className="p-5 rounded-2xl border border-[#D8E5EB] hover:border-[#008BA9] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${currentSt.bg} ${currentSt.text}`}
                          >
                            {currentSt.label}
                          </span>
                          <span className="text-xs text-[#53707B]">ID: {sub.id}</span>
                          <span className="text-xs text-[#53707B]">• {formatDateIndo(sub.submittedAt)}</span>
                        </div>

                        <h3 className="text-base font-bold text-[#0F242A]">
                          {payload.umkm?.name || "Nama Usaha Tidak Terbaca"}
                        </h3>

                        <p className="text-xs text-[#53707B]">
                          Pemohon: <strong>{payload.owner?.fullName}</strong> • HP: {payload.owner?.phone} • Dusun: {payload.location?.hamlet}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedSubmission(sub)}
                          className="px-4 py-2 bg-[#F7FAFC] hover:bg-[#008BA9] hover:text-white text-[#0F242A] text-xs font-bold rounded-xl border border-[#D8E5EB] transition-colors flex items-center gap-1.5"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Periksa Detail</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-[#53707B] space-y-2">
                <Store className="w-10 h-10 mx-auto text-[#D8E5EB]" />
                <p className="text-sm font-medium">Tidak ada pengajuan pada filter ini.</p>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: DAFTAR SEMUA UMKM */}
        {activeTab === "umkm" && (
          <section className="bg-white rounded-3xl border border-[#D8E5EB] shadow-xs p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-4">
              <h2 className="text-lg font-bold text-[#00414F]">
                Daftar Seluruh UMKM Terdaftar ({umkmList.length})
              </h2>
            </div>

            {/* Sub-Bar Paginasi di Bagian Atas (Opsi 1) */}
            {umkmList.length > 0 && (
              <Pagination
                variant="top"
                currentPage={pageUmkm}
                totalItems={umkmList.length}
                pageSize={pageSize}
                onPageChange={setPageUmkm}
                onPageSizeChange={setPageSize}
                itemLabel="UMKM terdaftar"
              />
            )}

            {umkmList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paginatedUmkm.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl border border-[#D8E5EB] space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                            item.status === "active"
                              ? "bg-[#E6F7FA] text-[#00414F]"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {item.status === "active" ? "AKTIF / TAYANG" : "DITANGGUHKAN"}
                        </span>
                        <span className="text-xs text-[#53707B]">
                          Terdaftar: {formatDateIndo(item.createdAt)}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0F242A]">{item.name}</h3>
                      <p className="text-xs text-[#53707B] line-clamp-2">{item.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-[#D8E5EB] flex items-center justify-between gap-2">
                      <Link
                        href={`/umkm/${item.slug}`}
                        target="_blank"
                        className="text-xs font-bold text-[#008BA9] hover:underline flex items-center gap-1"
                      >
                        <span>Lihat Etalase Publik</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>

                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => handleToggleSuspend(item.id, item.status)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1 ${
                          item.status === "active"
                            ? "bg-red-50 hover:bg-red-100 text-red-700"
                            : "bg-[#E6F7FA] hover:bg-[#008BA9] hover:text-white text-[#00414F]"
                        }`}
                      >
                        {processingActionId === item.id && (
                          <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                        )}
                        <span>{item.status === "active" ? "Tangguhkan" : "Aktifkan Kembali"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-[#53707B] space-y-2">
                <Store className="w-10 h-10 mx-auto text-[#D8E5EB]" />
                <p className="text-sm font-medium">Belum ada UMKM yang terdaftar.</p>
              </div>
            )}
          </section>
        )}

        {/* TAB 3: KELOLA PETUGAS DESA */}
        {activeTab === "staff" && (
          <section className="bg-white rounded-3xl border border-[#D8E5EB] shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8E5EB] pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#00414F]">
                  Daftar Petugas & Pengelola Admin Desa
                </h2>
                <p className="text-xs text-[#53707B]">
                  Kelola staf perangkat desa yang berhak memoderasi dan memverifikasi pendaftaran UMKM.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddStaffModal(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                <span>+ Tambah Petugas Desa Baru</span>
              </button>
            </div>

            {/* Sub-Bar Paginasi di Bagian Atas (Opsi 1) */}
            {staffList.length > 0 && (
              <Pagination
                variant="top"
                currentPage={pageStaff}
                totalItems={staffList.length}
                pageSize={pageSize}
                onPageChange={setPageStaff}
                onPageSizeChange={setPageSize}
                itemLabel="petugas desa"
              />
            )}

            {/* List Petugas Admin */}
            {staffList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedStaff.map((staff) => {
                  const isSuper = staff.role === "superadmin";
                  const isActive = staff.status === "active";

                  return (
                    <div
                      key={staff.id}
                      className="p-5 rounded-2xl border border-[#D8E5EB] bg-[#F7FAFC] space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              isSuper
                                ? "bg-[#FEF7E6] text-[#946200] border border-[#D08E0D]/30"
                                : "bg-[#E6F7FA] text-[#006A82] border border-[#008BA9]/30"
                            }`}
                          >
                            {isSuper ? "⭐ Superadmin Desa" : "🏛️ Admin Petugas Desa"}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                              isActive ? "text-[#00BA88]" : "text-red-600"
                            }`}
                          >
                            {isActive ? (
                              <>
                                <UserCheck className="w-3.5 h-3.5" />
                                <span>Aktif</span>
                              </>
                            ) : (
                              <>
                                <UserX className="w-3.5 h-3.5" />
                                <span>Dinonaktifkan</span>
                              </>
                            )}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-[#0F242A]">{staff.fullName}</h3>

                        <div className="space-y-1 text-xs text-[#53707B]">
                          {staff.email && (
                            <p className="flex items-center gap-1.5 truncate">
                              <Mail className="w-3.5 h-3.5 text-[#008BA9] shrink-0" />
                              <span>{staff.email}</span>
                            </p>
                          )}
                          {staff.phone && (
                            <p className="flex items-center gap-1.5">
                              <Phone className="w-3.5 h-3.5 text-[#D08E0D] shrink-0" />
                              <span>{staff.phone}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-3 border-t border-[#D8E5EB] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedStaffForPassword(staff);
                            setNewStaffPassword("");
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#EDF4F7] text-[#00414F] text-xs font-bold border border-[#D8E5EB] transition-colors flex items-center gap-1"
                        >
                          <KeyRound className="w-3.5 h-3.5 text-[#008BA9]" />
                          <span>Ganti Sandi</span>
                        </button>

                        {staff.id !== admin.userId && (
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleToggleStaffStatus(staff)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1 ${
                              isActive
                                ? "bg-red-50 hover:bg-red-100 text-red-700"
                                : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {processingActionId === staff.id && (
                              <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                            )}
                            <span>{isActive ? "Nonaktifkan" : "Aktifkan"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-[#53707B]">
                Belum ada staf petugas desa terdaftar.
              </div>
            )}
          </section>
        )}

        {/* TAB 4: AUDIT TRAIL LOGS */}
        {activeTab === "audit" && (
          <section className="bg-white rounded-3xl border border-[#D8E5EB] shadow-xs p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#00414F] border-b border-[#D8E5EB] pb-3">
              Catatan Log Audit Moderasi Desa ({auditLogs.length})
            </h2>

            {/* Sub-Bar Paginasi di Bagian Atas (Opsi 1) */}
            {auditLogs.length > 0 && (
              <Pagination
                variant="top"
                currentPage={pageLogs}
                totalItems={auditLogs.length}
                pageSize={pageSize}
                onPageChange={setPageLogs}
                onPageSizeChange={setPageSize}
                itemLabel="catatan aktivitas"
              />
            )}

            {auditLogs.length > 0 ? (
              <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-2">
                {paginatedLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3.5 rounded-xl bg-[#F7FAFC] border border-[#D8E5EB] text-xs space-y-1 text-[#0F242A]"
                  >
                    <div className="flex items-center justify-between text-[#53707B]">
                      <span>Petugas ID: <strong>{log.actorUserId}</strong> ({log.actorRole})</span>
                      <span>{formatDateIndo(log.createdAt)}</span>
                    </div>
                    <p className="font-semibold text-[#008BA9]">
                      AKSI: {log.action} • Objek: {log.entityType} ({log.entityId})
                    </p>
                    {log.reason && (
                      <p className="text-[#53707B]">Catatan: {log.reason}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-[#53707B]">
                Belum ada catatan aktivitas sistem.
              </div>
            )}
          </section>
        )}
      </main>

      {/* MODAL 1: Pemeriksaan Detail Pengajuan UMKM */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-2xl w-full p-5 sm:p-7 shadow-2xl my-auto max-h-[90vh] flex flex-col">
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3 shrink-0">
              <div>
                <span className="text-xs font-bold uppercase text-[#53707B]">
                  Layar Pemeriksaan Pengajuan
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#00414F]">
                  ID: {selectedSubmission.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
                aria-label="Tutup jendela pemeriksaan"
              >
                ✕
              </button>
            </div>

            {actionError && (
              <div className="p-3 my-2 bg-red-50 text-red-700 text-xs font-semibold rounded-xl shrink-0">
                {actionError}
              </div>
            )}

            {/* Scrollable Content inside Modal */}
            <div className="overflow-y-auto pr-1 sm:pr-2 space-y-4 pt-3 flex-1">
              {(() => {
                let p: any = {};
                try {
                  p = JSON.parse(selectedSubmission.payloadSnapshot);
                } catch {}

                return (
                  <div className="space-y-4 text-xs sm:text-sm text-[#0F242A]">
                    {/* Pemohon & Profil */}
                    <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#D8E5EB]">
                      <h4 className="font-bold text-[#00414F] flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[#008BA9]" />
                        <span>Data Pemohon & Usaha</span>
                      </h4>
                      <p>
                        <strong>Nama Pemilik:</strong> {p.owner?.fullName} ({p.owner?.phone})
                      </p>
                      <p>
                        <strong>Nama Usaha:</strong> {p.umkm?.name}
                      </p>
                      <p>
                        <strong>Ringkasan:</strong> {p.umkm?.summary}
                      </p>
                      <p>
                        <strong>Deskripsi Usaha:</strong> {p.umkm?.description}
                      </p>
                    </div>

                    {/* Lokasi & Kontak */}
                    <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#D8E5EB]">
                      <h4 className="font-bold text-[#00414F] flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#D08E0D]" />
                        <span>Lokasi & Kontak Pemesanan</span>
                      </h4>
                      <p>
                        <strong>Dusun:</strong> <span className="text-[#008BA9] font-bold">{getHamletLabel(p.location?.hamlet)}</span>
                      </p>
                      <p>
                        <strong>Alamat:</strong> {p.location?.addressLine}
                      </p>
                      <p>
                        <strong>WhatsApp:</strong> {p.contact?.whatsapp}
                      </p>
                    </div>

                    {/* Produk Pertama */}
                    {p.product && (
                      <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#D8E5EB]">
                        <h4 className="font-bold text-[#00414F] flex items-center gap-1.5">
                          <Package className="w-4 h-4 text-[#008BA9]" />
                          <span>Produk Pertama yang Diajukan</span>
                        </h4>
                        <p>
                          <strong>Nama Produk:</strong> {p.product.name}
                        </p>
                        <p>
                          <strong>Harga:</strong> {formatRupiah(p.product.priceAmount)}
                        </p>
                        <p>
                          <strong>Deskripsi Produk:</strong> {p.product.description}
                        </p>
                      </div>
                    )}

                    {/* Aksi Moderasi */}
                    {selectedSubmission.status === "pending" ||
                    selectedSubmission.status === "needs_revision" ? (
                      <div className="pt-4 border-t border-[#D8E5EB] space-y-4">
                        <h4 className="font-bold text-[#00414F]">
                          Keputusan Verifikasi Admin:
                        </h4>

                        {/* Tombol Setujui */}
                        <div className="p-3 bg-[#E6F7FA] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <div className="text-xs text-[#00414F]">
                            <strong>Setujui & Terbitkan:</strong> UMKM dan produk akan langsung tayang di katalog publik.
                          </div>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleApprove(selectedSubmission.id)}
                            className="px-5 py-2.5 bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold rounded-xl shadow-xs shrink-0 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto text-center inline-flex items-center justify-center gap-1.5"
                          >
                            {isProcessing ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Menyetujui...</span>
                              </>
                            ) : (
                              <span>Setujui Sekarang</span>
                            )}
                          </button>
                        </div>

                        {/* Minta Perbaikan */}
                        <div className="space-y-2 p-3 bg-blue-50 rounded-2xl border border-blue-200">
                          <label className="block text-xs font-bold text-blue-950">
                            Minta Perbaikan kepada Pemilik (Catatan Wajib):
                          </label>
                          <input
                            type="text"
                            value={revisionNote}
                            onChange={(e) => setRevisionNote(e.target.value)}
                            placeholder="contoh: Mohon perjelas deskripsi bahan dan foto produk..."
                            className="w-full bg-white border border-blue-300 rounded-xl p-2.5 text-xs text-[#0F242A]"
                          />
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleRequestRevision(selectedSubmission.id)}
                            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                          >
                            {isProcessing ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Mengirim...</span>
                              </>
                            ) : (
                              <span>Kirim Catatan Perbaikan</span>
                            )}
                          </button>
                        </div>

                        {/* Tolak Pengajuan */}
                        <div className="space-y-2 p-3 bg-red-50 rounded-2xl border border-red-200">
                          <label className="block text-xs font-bold text-red-950">
                            Tolak Pengajuan (Alasan Wajib):
                          </label>
                          <input
                            type="text"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="contoh: Bukan merupakan warga atau unit usaha di wilayah desa..."
                            className="w-full bg-white border border-red-300 rounded-xl p-2.5 text-xs text-[#0F242A]"
                          />
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleReject(selectedSubmission.id)}
                            className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                          >
                            {isProcessing ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Memproses...</span>
                              </>
                            ) : (
                              <span>Tolak Pengajuan</span>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-gray-100 rounded-xl text-xs text-gray-700 font-medium">
                        Status pengajuan ini sudah final: <strong>{selectedSubmission.status.toUpperCase()}</strong>.
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Tambah Petugas Admin Desa Baru */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-md w-full p-6 sm:p-8 shadow-2xl my-auto space-y-5">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E6F7FA] text-[#008BA9] flex items-center justify-center">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-[#00414F]">
                  Tambah Petugas Admin
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddStaffModal(false)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
              >
                ✕
              </button>
            </div>

            {staffError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-xl">
                {staffError}
              </div>
            )}

            <form onSubmit={handleCreateStaff} className="space-y-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Nama Lengkap Petugas *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="contoh: Ibu Ratna Dewi"
                  className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Email Login Petugas *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="contoh: ratna@temonwetan.desa.id"
                  className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Nomor Telepon / WhatsApp
                </label>
                <input
                  type="text"
                  name="phone"
                  placeholder="contoh: 081234567890"
                  className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Kata Sandi Awal (Min. 8 Karakter) *
                </label>
                <div className="relative">
                  <input
                    type={showAddStaffPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={8}
                    placeholder="••••••••"
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl pl-3 pr-10 py-2.5 text-xs text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAddStaffPassword(!showAddStaffPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#53707B] hover:text-[#008BA9] p-1"
                  >
                    {showAddStaffPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#D8E5EB] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>Simpan Petugas</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Reset Kata Sandi Petugas */}
      {selectedStaffForPassword && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs p-3 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white rounded-3xl border border-[#D8E5EB] max-w-md w-full p-6 sm:p-8 shadow-2xl my-auto space-y-5">
            <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <KeyRound className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#00414F]">
                  Ganti Kata Sandi Petugas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStaffForPassword(null)}
                className="w-8 h-8 rounded-full bg-[#F7FAFC] hover:bg-[#EDF4F7] flex items-center justify-center text-[#53707B] hover:text-[#0F242A] font-bold text-base transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-[#F7FAFC] rounded-xl border border-[#D8E5EB] text-xs text-[#0F242A]">
              Mengubah kata sandi untuk: <strong>{selectedStaffForPassword.fullName}</strong> ({selectedStaffForPassword.email})
            </div>

            <form onSubmit={handleResetStaffPassword} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Kata Sandi Baru (Min. 8 Karakter) *
                </label>
                <div className="relative">
                  <input
                    type={showResetPassword ? "text" : "password"}
                    value={newStaffPassword}
                    onChange={(e) => setNewStaffPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Masukkan sandi baru..."
                    className="w-full bg-[#F7FAFC] border border-[#D8E5EB] rounded-xl pl-3 pr-10 py-2.5 text-xs text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetPassword(!showResetPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#53707B] hover:text-[#008BA9] p-1"
                  >
                    {showResetPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#D8E5EB] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedStaffForPassword(null)}
                  className="py-2.5 px-4 rounded-xl border border-[#D8E5EB] text-xs font-bold text-[#0F242A] hover:bg-[#EDF4F7]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="py-2.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-xs font-bold shadow-xs disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>Update Kata Sandi</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
