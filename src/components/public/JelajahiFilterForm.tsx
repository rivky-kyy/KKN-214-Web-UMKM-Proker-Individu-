"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, SlidersHorizontal, Loader2 } from "lucide-react";
import { getHamletLabel } from "@/domain/umkm/hamlets";

interface JelajahiFilterFormProps {
  initialSearch?: string;
  initialHamlet?: string;
  activeCategory?: string;
  hamlets: string[];
}

export function JelajahiFilterForm({
  initialSearch = "",
  initialHamlet = "",
  activeCategory,
  hamlets,
}: JelajahiFilterFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("q")?.toString().trim() || "";
    const hamlet = formData.get("hamlet")?.toString().trim() || "";
    const category = formData.get("category")?.toString().trim() || "";

    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (hamlet) params.set("hamlet", hamlet);
    if (category) params.set("category", category);

    startTransition(() => {
      router.push(`/jelajahi?${params.toString()}`);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
      {/* Search query input */}
      <div className="sm:col-span-7 relative">
        <Search className="w-5 h-5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          name="q"
          defaultValue={initialSearch}
          disabled={isPending}
          placeholder="Cari nama UMKM atau produk..."
          className="w-full bg-surface border border-line rounded-xl pl-11 pr-4 py-2.5 text-sm text-ink placeholder:text-muted focus:bg-white focus:border-teal-official focus:outline-none transition-colors disabled:opacity-60"
        />
      </div>

      {/* Hamlet / Dusun dropdown */}
      <div className="sm:col-span-3 relative">
        <MapPin className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <select
          name="hamlet"
          defaultValue={initialHamlet}
          disabled={isPending}
          className="w-full bg-surface border border-line rounded-xl pl-10 pr-8 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none appearance-none transition-colors disabled:opacity-60"
        >
          <option value="">Semua Dusun</option>
          {hamlets.map((h) => (
            <option key={h} value={h}>
              {getHamletLabel(h)}
            </option>
          ))}
        </select>
      </div>

      {/* Hidden category if already selected */}
      {activeCategory && <input type="hidden" name="category" value={activeCategory} />}

      {/* Submit Filter Button */}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-teal-official hover:bg-teal-dark text-white text-sm font-bold py-2.5 px-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>Mencari...</span>
            </>
          ) : (
            <>
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span>Terapkan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
