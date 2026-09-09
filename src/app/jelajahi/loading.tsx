import { Loader2 } from "lucide-react";

export default function JelajahiLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EE]">
      {/* Header Placeholder Placeholder */}
      <div className="h-18 border-b border-[#D8E5EB] bg-white" />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Title Skeleton */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
          <div className="h-7 w-64 bg-slate-200 rounded-xl mx-auto animate-pulse" />
          <div className="h-4 w-96 max-w-full bg-slate-100 rounded-md mx-auto animate-pulse" />
        </div>

        {/* Filter Bar Skeleton */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#D8E5EB] shadow-xs space-y-4 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7 h-11 bg-slate-100 rounded-xl animate-pulse" />
            <div className="sm:col-span-3 h-11 bg-slate-100 rounded-xl animate-pulse" />
            <div className="sm:col-span-2 h-11 bg-slate-200 rounded-xl animate-pulse" />
          </div>
          <div className="pt-2 border-t border-[#D8E5EB] flex items-center gap-2 overflow-x-auto pb-1">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-8 w-24 bg-slate-100 rounded-full animate-pulse shrink-0"
              />
            ))}
          </div>
        </div>

        {/* Loading Indicator */}
        <div className="flex items-center justify-center gap-2 py-4 text-xs font-semibold text-[#008BA9]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Memuat etalase UMKM desa...</span>
        </div>

        {/* Grid Kartu UMKM Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-[#D8E5EB] overflow-hidden shadow-xs flex flex-col justify-between animate-pulse"
            >
              <div className="w-full h-44 bg-slate-200" />
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-slate-100 rounded-full" />
                  <div className="h-5 w-3/4 bg-slate-200 rounded" />
                  <div className="h-3.5 w-full bg-slate-100 rounded" />
                  <div className="h-3.5 w-2/3 bg-slate-100 rounded" />
                </div>
                <div className="pt-3 border-t border-[#D8E5EB] flex items-center justify-between">
                  <div className="h-3 w-28 bg-slate-100 rounded" />
                  <div className="h-3 w-16 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
