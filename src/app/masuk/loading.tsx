import { Loader2 } from "lucide-react";

export default function MasukLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        <p className="text-xs sm:text-sm font-medium text-slate-500">
          Memuat halaman masuk...
        </p>
      </div>
    </div>
  );
}
