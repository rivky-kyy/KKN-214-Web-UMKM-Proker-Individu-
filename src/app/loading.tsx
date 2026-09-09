import { Loader2 } from "lucide-react";

export default function RootLoading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 space-y-4">
      <div className="relative flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-teal-light border border-teal-official/20 flex items-center justify-center shadow-xs">
          <Loader2 className="w-7 h-7 text-teal-official animate-spin" />
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="text-sm font-bold text-[#00414F]">
          Memuat Etalase Kalurahan Temon Wetan...
        </p>
        <p className="text-xs text-[#53707B]">
          Menyiapkan data usaha dan katalog produk warga.
        </p>
      </div>
    </div>
  );
}
