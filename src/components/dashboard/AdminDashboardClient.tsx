"use client";

import { useState } from "react";
import { formatDateIndo, formatRupiah } from "@/lib/utils/format";
import {
  approveSubmissionAction,
  requestRevisionAction,
  rejectSubmissionAction,
  toggleUmkmStatusAction,
} from "@/domain/moderation/admin-actions";
import { logoutAction } from "@/lib/auth/actions";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Eye,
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
} from "lucide-react";

interface AdminDashboardClientProps {
  admin: {
    userId: string;
    fullName: string;
    role: string;
  };
  submissions: any[];
  umkmList: any[];
  auditLogs: any[];
}

export function AdminDashboardClient({
  admin,
  submissions,
  umkmList,
  auditLogs,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<"submissions" | "umkm" | "audit">("submissions");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedSubmission, setSelectedSubmission] = useState<any | null>(null);
  const [revisionNote, setRevisionNote] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [actionError, setActionError] = useState("");

  // Filtered Submissions
  const filteredSubmissions = submissions.filter((s) => {
    if (filterStatus === "all") return true;
    return s.status === filterStatus;
  });

  const pendingCount = submissions.filter((s) => s.status === "pending").length;
  const revisionCount = submissions.filter((s) => s.status === "needs_revision").length;
  const activeUmkmCount = umkmList.filter((u) => u.status === "active").length;

  const handleApprove = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menyetujui dan menerbitkan UMKM ini?")) return;
    setIsProcessing(true);
    setActionError("");
    const res = await approveSubmissionAction(id);
    setIsProcessing(false);
    if (res?.error) {
      setActionError(res.error);
    } else {
      setSelectedSubmission(null);
    }
  };

  const handleRequestRevision = async (id: string) => {
    if (!revisionNote.trim()) {
      alert("Mohon isi catatan perbaikan terlebih dahulu.");
      return;
    }
    setIsProcessing(true);
    setActionError("");
    const res = await requestRevisionAction(id, revisionNote);
    setIsProcessing(false);
    if (res?.error) {
      setActionError(res.error);
    } else {
      setRevisionNote("");
      setSelectedSubmission(null);
    }
  };

  const handleReject = async (id: string) => {
    if (!rejectReason.trim()) {
      alert("Mohon isi alasan penolakan.");
      return;
    }
    if (!confirm("Apakah Anda yakin ingin menolak pengajuan ini?")) return;
    setIsProcessing(true);
    setActionError("");
    const res = await rejectSubmissionAction(id, rejectReason);
    setIsProcessing(false);
    if (res?.error) {
      setActionError(res.error);
    } else {
      setRejectReason("");
      setSelectedSubmission(null);
    }
  };

  const handleToggleSuspend = async (umkmId: string, currentStatus: string) => {
    const targetStatus = currentStatus === "active" ? "suspended" : "active";
    const promptMsg =
      targetStatus === "suspended"
        ? "Tangguhkan UMKM ini? Halaman etalase akan langsung hilang dari katalog publik."
        : "Aktifkan kembali UMKM ini?";
    if (!confirm(promptMsg)) return;

    await toggleUmkmStatusAction(umkmId, targetStatus);
  };

  return (
    <div className="min-h-screen bg-[#FBF7EE] pb-24">
      {/* Top Header Dashboard Admin */}
      <header className="bg-white border-b border-[#DDE3DF] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#123B2A] flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5 text-[#E6F1EA]" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold text-[#123B2A] leading-tight">
                Panel Moderasi Admin Desa
              </span>
              <span className="block text-xs text-[#68746E]">
                Petugas: {admin.fullName} ({admin.role.toUpperCase()})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#1C6244] bg-[#E6F1EA] hover:bg-[#DDE3DF] px-3.5 py-2 rounded-xl transition-colors"
            >
              <span>Lihat Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Metric Cards Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-[#DDE3DF] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#68746E]">Menunggu Review</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-amber-700">{pendingCount}</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-[11px] text-[#68746E]">Pengajuan baru</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#DDE3DF] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#68746E]">Perlu Perbaikan</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-blue-700">{revisionCount}</span>
              <AlertCircle className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-[11px] text-[#68746E]">Menunggu respon pemilik</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#DDE3DF] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#68746E]">UMKM Aktif Terbit</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#1C6244]">{activeUmkmCount}</span>
              <CheckCircle2 className="w-5 h-5 text-[#1C6244]" />
            </div>
            <p className="text-[11px] text-[#68746E]">Tayang di katalog publik</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-[#DDE3DF] shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase text-[#68746E]">Total Pengajuan</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-[#123B2A]">{submissions.length}</span>
              <FileText className="w-5 h-5 text-[#123B2A]" />
            </div>
            <p className="text-[11px] text-[#68746E]">Sejak sistem dibuka</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#DDE3DF] pb-2">
          <button
            type="button"
            onClick={() => setActiveTab("submissions")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              activeTab === "submissions"
                ? "bg-[#123B2A] text-white shadow-xs"
                : "bg-white text-[#68746E] hover:bg-[#F2EADB]"
            }`}
          >
            Antrean Verifikasi ({submissions.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("umkm")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              activeTab === "umkm"
                ? "bg-[#123B2A] text-white shadow-xs"
                : "bg-white text-[#68746E] hover:bg-[#F2EADB]"
            }`}
          >
            Semua UMKM ({umkmList.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("audit")}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              activeTab === "audit"
                ? "bg-[#123B2A] text-white shadow-xs"
                : "bg-white text-[#68746E] hover:bg-[#F2EADB]"
            }`}
          >
            Audit Trail Logs ({auditLogs.length})
          </button>
        </div>

        {/* TAB 1: ANTREAN VERIFIKASI SUBMISSIONS */}
        {activeTab === "submissions" && (
          <section className="bg-white rounded-3xl border border-[#DDE3DF] shadow-xs p-6 space-y-6">
            {/* Filter status */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DF] pb-4">
              <h2 className="text-lg font-bold text-[#123B2A]">
                Daftar Pengajuan Masuk
              </h2>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#68746E] mr-1 font-semibold">Filter:</span>
                {[
                  { key: "all", label: "Semua" },
                  { key: "pending", label: "Menunggu" },
                  { key: "needs_revision", label: "Perlu Revisi" },
                  { key: "approved", label: "Disetujui" },
                  { key: "rejected", label: "Ditolak" },
                ].map((st) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setFilterStatus(st.key)}
                    className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-colors ${
                      filterStatus === st.key
                        ? "bg-[#1C6244] text-white"
                        : "bg-[#FBF7EE] text-[#68746E] hover:bg-[#F2EADB]"
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List / Table Submissions */}
            {filteredSubmissions.length > 0 ? (
              <div className="space-y-3">
                {filteredSubmissions.map((sub) => {
                  let parsedPayload: any = {};
                  try {
                    parsedPayload = JSON.parse(sub.payloadSnapshot);
                  } catch {}

                  const statusBadges: Record<string, any> = {
                    pending: { label: "Menunggu Verifikasi", bg: "bg-amber-100 text-amber-900" },
                    needs_revision: { label: "Perlu Perbaikan", bg: "bg-blue-100 text-blue-900" },
                    approved: { label: "Disetujui / Aktif", bg: "bg-[#E6F1EA] text-[#1C6244]" },
                    rejected: { label: "Ditolak", bg: "bg-red-100 text-red-900" },
                  };

                  const badge = statusBadges[sub.status] || {
                    label: sub.status,
                    bg: "bg-gray-100 text-gray-800",
                  };

                  return (
                    <div
                      key={sub.id}
                      className="p-4 sm:p-5 rounded-2xl border border-[#DDE3DF] bg-[#FBF7EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badge.bg}`}>
                            {badge.label}
                          </span>
                          <span className="text-xs text-[#68746E]">
                            ID: <strong className="font-mono">{sub.id}</strong>
                          </span>
                          <span className="text-xs text-[#68746E]">
                            • {formatDateIndo(sub.createdAt)}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-[#1D2722]">
                          {parsedPayload.umkm?.name || "Nama Usaha Baru"}
                        </h3>

                        <p className="text-xs text-[#68746E]">
                          Pemohon: <strong>{parsedPayload.owner?.fullName || sub.submitterName}</strong> • HP: {parsedPayload.contact?.whatsapp || sub.submitterPhone} • Dusun: {parsedPayload.location?.hamlet || "-"}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedSubmission(sub)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-[#1C6244] text-[#123B2A] hover:text-white border border-[#DDE3DF] rounded-xl text-xs font-bold transition-all shadow-xs"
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
              <div className="p-8 text-center text-sm text-[#68746E]">
                Tidak ada pengajuan yang sesuai dengan filter.
              </div>
            )}
          </section>
        )}

        {/* TAB 2: SEMUA UMKM */}
        {activeTab === "umkm" && (
          <section className="bg-white rounded-3xl border border-[#DDE3DF] shadow-xs p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#123B2A] border-b border-[#DDE3DF] pb-4">
              Manajemen Seluruh Profil UMKM ({umkmList.length})
            </h2>

            <div className="space-y-3">
              {umkmList.map((u) => (
                <div
                  key={u.id}
                  className="p-4 rounded-2xl border border-[#DDE3DF] bg-[#FBF7EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          u.status === "active"
                            ? "bg-[#E6F1EA] text-[#1C6244]"
                            : "bg-red-100 text-red-900"
                        }`}
                      >
                        {u.status === "active" ? "Aktif / Terbit" : "Ditangguhkan"}
                      </span>
                      <span className="text-xs text-[#68746E]">
                        Kategori: {u.categoryName || "Umum"}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#1D2722] flex items-center gap-2">
                      <span>{u.name}</span>
                      <Link
                        href={`/umkm/${u.slug}`}
                        target="_blank"
                        className="text-[#1C6244] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5 inline" />
                      </Link>
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSuspend(u.id, u.status)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        u.status === "active"
                          ? "bg-red-100 hover:bg-red-200 text-red-700"
                          : "bg-green-100 hover:bg-green-200 text-green-800"
                      }`}
                    >
                      {u.status === "active" ? "Tangguhkan" : "Aktifkan"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: AUDIT TRAIL LOGS */}
        {activeTab === "audit" && (
          <section className="bg-white rounded-3xl border border-[#DDE3DF] shadow-xs p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#123B2A] border-b border-[#DDE3DF] pb-4">
              Audit Trail Log Aktivitas Admin (Append-Only)
            </h2>

            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl border border-[#DDE3DF] bg-[#FBF7EE] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between text-[#68746E]">
                    <span className="font-bold text-[#1D2722]">
                      {log.actorName || "Admin"} ({log.actorRole})
                    </span>
                    <span>{formatDateIndo(log.createdAt)}</span>
                  </div>
                  <p className="font-semibold text-[#1C6244]">
                    AKSI: {log.action} • Objek: {log.entityType} ({log.entityId})
                  </p>
                  {log.reason && (
                    <p className="text-[#68746E]">Catatan: {log.reason}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Modal Pemeriksaan Detail Pengajuan */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl border border-[#DDE3DF] max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-[#DDE3DF] pb-3">
              <div>
                <span className="text-xs font-bold uppercase text-[#68746E]">
                  Layar Pemeriksaan Pengajuan
                </span>
                <h3 className="text-lg font-bold text-[#123B2A]">
                  ID: {selectedSubmission.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="text-[#68746E] hover:text-[#1D2722] p-1 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {actionError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-xl">
                {actionError}
              </div>
            )}

            {/* Snapshot Viewer */}
            {(() => {
              let p: any = {};
              try {
                p = JSON.parse(selectedSubmission.payloadSnapshot);
              } catch {}

              return (
                <div className="space-y-4 text-xs sm:text-sm text-[#1D2722]">
                  {/* Pemohon & Profil */}
                  <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#DDE3DF]">
                    <h4 className="font-bold text-[#123B2A] flex items-center gap-1.5">
                      <User className="w-4 h-4 text-[#1C6244]" />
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
                  <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#DDE3DF]">
                    <h4 className="font-bold text-[#123B2A] flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#BD643F]" />
                      <span>Lokasi & Kontak Pemesanan</span>
                    </h4>
                    <p>
                      <strong>Dusun:</strong> {p.location?.hamlet}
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
                    <div className="bg-[#FBF7EE] p-4 rounded-2xl space-y-2 border border-[#DDE3DF]">
                      <h4 className="font-bold text-[#123B2A] flex items-center gap-1.5">
                        <Package className="w-4 h-4 text-[#1C6244]" />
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
                    <div className="pt-4 border-t border-[#DDE3DF] space-y-4">
                      <h4 className="font-bold text-[#123B2A]">
                        Keputusan Verifikasi Admin:
                      </h4>

                      {/* Tombol Setujui */}
                      <div className="p-3 bg-[#E6F1EA] rounded-2xl flex items-center justify-between gap-3">
                        <div className="text-xs text-[#123B2A]">
                          <strong>Setujui & Terbitkan:</strong> UMKM dan produk akan langsung tayang di katalog publik.
                        </div>
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleApprove(selectedSubmission.id)}
                          className="px-5 py-2.5 bg-[#1C6244] hover:bg-[#174C36] text-white text-xs font-bold rounded-xl shadow-xs shrink-0 disabled:opacity-50"
                        >
                          Setujui Sekarang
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
                          className="w-full bg-white border border-blue-300 rounded-xl p-2.5 text-xs text-[#1D2722]"
                        />
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleRequestRevision(selectedSubmission.id)}
                          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl disabled:opacity-50"
                        >
                          Kirim Catatan Perbaikan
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
                          className="w-full bg-white border border-red-300 rounded-xl p-2.5 text-xs text-[#1D2722]"
                        />
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleReject(selectedSubmission.id)}
                          className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl disabled:opacity-50"
                        >
                          Tolak Pengajuan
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
      )}
    </div>
  );
}
