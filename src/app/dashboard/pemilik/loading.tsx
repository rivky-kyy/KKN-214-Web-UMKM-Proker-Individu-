import { Loader2, Store, Package } from "lucide-react";

export default function OwnerDashboardLoading() {
  return (
    <div className="min-h-screen bg-[#FBF7EE] pb-24">
      {/* Header Skeleton */}
      <header className="bg-white border-b border-[#D8E5EB] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#006A82]/10 animate-pulse flex items-center justify-center text-[#008BA9]">
              <Store className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="h-4 w-36 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-3 w-28 bg-slate-100 rounded-md animate-pulse" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-20 bg-slate-200 rounded-xl animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Skeleton */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Loading Indicator */}
        <div className="p-4 bg-white rounded-2xl border border-[#D8E5EB] shadow-xs flex items-center gap-3">
          <Loader2 className="w-5 h-5 text-[#008BA9] animate-spin shrink-0" />
          <span className="text-xs sm:text-sm font-semibold text-[#00414F]">
            Menyinkronkan data etalase dan produk UMKM Anda...
          </span>
        </div>

        {/* 3 Overview Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-[#D8E5EB] p-6 shadow-xs space-y-3"
            >
              <div className="h-4 w-28 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-8 w-44 bg-slate-100 rounded-lg animate-pulse" />
              <div className="h-3 w-32 bg-slate-100 rounded-md animate-pulse" />
            </div>
          ))}
        </div>

        {/* Product Section Skeleton */}
        <div className="bg-white rounded-3xl border border-[#D8E5EB] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#D8E5EB] pb-4">
            <div className="space-y-1.5">
              <div className="h-5 w-48 bg-slate-200 rounded-md animate-pulse" />
              <div className="h-3 w-64 bg-slate-100 rounded-md animate-pulse" />
            </div>
            <div className="h-9 w-32 bg-slate-200 rounded-xl animate-pulse" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-[#D8E5EB] bg-[#FBF7EE] flex gap-4 items-center"
              >
                <div className="w-20 h-20 rounded-xl bg-slate-200 animate-pulse shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
                  <div className="h-3 w-1/2 bg-slate-100 rounded animate-pulse" />
                  <div className="h-3 w-1/3 bg-slate-100 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
