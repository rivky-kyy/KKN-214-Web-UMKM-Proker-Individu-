import { Loader2, ShieldCheck } from "lucide-react";

export default function AdminDashboardLoading() {
  return (
    <div className="min-h-screen bg-[#FBF7EE] pb-24">
      {/* Header Skeleton */}
      <header className="bg-white border-b border-[#D8E5EB] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center text-teal-official shadow-xs animate-pulse">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <div className="h-4 w-40 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-3 w-32 bg-slate-100 rounded-md animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-20 bg-slate-200 rounded-xl animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Content Skeleton */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Status Loading Bar */}
        <div className="p-4 bg-white rounded-2xl border border-[#D8E5EB] shadow-xs flex items-center gap-3">
          <Loader2 className="w-5 h-5 text-teal-official animate-spin shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-[#00414F]">
            Menyinkronkan data verifikasi & pengajuan UMKM Kalurahan Temon Wetan...
          </span>
        </div>

        {/* 4 KPI Cards Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-3xl border border-[#D8E5EB] shadow-xs space-y-2"
            >
              <div className="h-3 w-24 bg-slate-200 rounded animate-pulse" />
              <div className="h-7 w-16 bg-slate-100 rounded-md animate-pulse" />
              <div className="h-2.5 w-32 bg-slate-100 rounded animate-pulse" />
            </div>
          ))}
        </div>

        {/* Tabs Bar Skeleton */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#D8E5EB]">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-10 w-36 bg-slate-200 rounded-xl animate-pulse shrink-0"
            />
          ))}
        </div>

        {/* Table / Submissions List Skeleton */}
        <div className="bg-white rounded-3xl border border-[#D8E5EB] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#D8E5EB]">
            <div className="h-5 w-48 bg-slate-200 rounded animate-pulse" />
            <div className="h-8 w-28 bg-slate-100 rounded-xl animate-pulse" />
          </div>

          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="p-4 rounded-2xl border border-[#D8E5EB] bg-[#F7FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-pulse"
            >
              <div className="space-y-2 flex-1">
                <div className="h-4 w-1/3 bg-slate-200 rounded" />
                <div className="h-3 w-1/2 bg-slate-100 rounded" />
                <div className="h-2.5 w-1/4 bg-slate-100 rounded" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-24 bg-slate-200 rounded-xl" />
                <div className="h-8 w-20 bg-slate-200 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
