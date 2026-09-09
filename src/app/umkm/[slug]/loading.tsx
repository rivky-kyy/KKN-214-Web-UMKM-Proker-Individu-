import { Loader2 } from "lucide-react";

export default function UmkmDetailLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EE]">
      {/* Header Placeholder */}
      <div className="h-18 border-b border-[#D8E5EB] bg-white" />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-48 bg-slate-200 rounded-md animate-pulse" />

        {/* Hero Banner & Store Header Skeleton */}
        <div className="bg-white rounded-3xl border border-[#D8E5EB] overflow-hidden shadow-sm animate-pulse">
          <div className="w-full h-56 sm:h-72 bg-slate-200" />
          <div className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="h-4 w-28 bg-slate-100 rounded-full" />
                <div className="h-7 w-64 bg-slate-200 rounded-lg" />
              </div>
              <div className="h-11 w-44 bg-slate-200 rounded-xl" />
            </div>
            <div className="h-4 w-full max-w-2xl bg-slate-100 rounded" />
            <div className="h-4 w-3/4 bg-slate-100 rounded" />
          </div>
        </div>

        {/* Indicator */}
        <div className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#008BA9]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Memuat rincian toko dan katalog produk...</span>
        </div>

        {/* Content Columns Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-[#D8E5EB] p-6 space-y-3 animate-pulse">
              <div className="h-5 w-36 bg-slate-200 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-5/6 bg-slate-100 rounded" />
            </div>

            <div className="bg-white rounded-3xl border border-[#D8E5EB] p-6 space-y-4 animate-pulse">
              <div className="h-5 w-44 bg-slate-200 rounded" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-48 bg-slate-100 rounded-2xl" />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-[#D8E5EB] p-6 space-y-3 animate-pulse">
              <div className="h-5 w-32 bg-slate-200 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-2/3 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
