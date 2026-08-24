import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { UmkmCard } from "@/components/public/UmkmCard";
import { CategoryChips } from "@/components/public/CategoryChips";
import { getPublicUmkmList, getActiveHamlets } from "@/domain/umkm/queries";
import { getActiveCategories } from "@/domain/categories/queries";
import { Search, MapPin, SlidersHorizontal, RotateCcw, AlertCircle } from "lucide-react";
import Link from "next/link";

interface JelajahiPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    hamlet?: string;
  }>;
}

export const metadata = {
  title: "Jelajahi UMKM Desa — Cari Produk & Usaha Lokal",
  description:
    "Cari dan temukan daftar lengkap seluruh UMKM terverifikasi di desa berdasarkan kategori dan wilayah dusun.",
};

export default async function JelajahiPage({ searchParams }: JelajahiPageProps) {
  const resolvedParams = await searchParams;
  const search = resolvedParams.q || "";
  const category = resolvedParams.category || "";
  const hamlet = resolvedParams.hamlet || "";

  const [umkmList, categories, hamlets] = await Promise.all([
    getPublicUmkmList({
      search,
      category,
      hamlet,
      limit: 30,
    }),
    getActiveCategories(),
    getActiveHamlets(),
  ]);

  const hasActiveFilters = Boolean(search || category || hamlet);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        {/* Page Header */}
        <div className="space-y-2 mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#BD643F]">
            Katalog Lengkap
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#123B2A]">
            Jelajahi Seluruh UMKM Desa
          </h1>
          <p className="text-sm sm:text-base text-[#68746E]">
            Gunakan pencarian dan filter untuk menemukan produk yang Anda butuhkan.
          </p>
        </div>

        {/* Filter Bar & Search Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#DDE3DF] shadow-xs space-y-4 mb-8">
          {/* Baris Input & Dusun */}
          <form method="GET" action="/jelajahi" className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search query input */}
            <div className="sm:col-span-7 relative">
              <Search className="w-5 h-5 text-[#68746E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="q"
                defaultValue={search}
                placeholder="Cari nama UMKM atau produk..."
                className="w-full bg-[#FBF7EE] border border-[#DDE3DF] rounded-xl pl-11 pr-4 py-2.5 text-sm text-[#1D2722] placeholder:text-[#68746E] focus:bg-white focus:border-[#1C6244] transition-colors"
              />
            </div>

            {/* Hamlet / Dusun dropdown */}
            <div className="sm:col-span-3 relative">
              <MapPin className="w-4 h-4 text-[#68746E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                name="hamlet"
                defaultValue={hamlet}
                className="w-full bg-[#FBF7EE] border border-[#DDE3DF] rounded-xl pl-10 pr-8 py-2.5 text-sm text-[#1D2722] focus:bg-white focus:border-[#1C6244] appearance-none transition-colors"
              >
                <option value="">Semua Dusun</option>
                {hamlets.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            {/* Hidden category if already selected */}
            {category && <input type="hidden" name="category" value={category} />}

            {/* Submit Filter Button */}
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full bg-[#1C6244] hover:bg-[#174C36] text-white text-sm font-bold py-2.5 px-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Terapkan</span>
              </button>
            </div>
          </form>

          {/* Chips Kategori */}
          <div className="pt-2 border-t border-[#DDE3DF]">
            <CategoryChips categories={categories} activeSlug={category} />
          </div>
        </div>

        {/* Status Filter & Jumlah Hasil */}
        <div className="flex items-center justify-between mb-6 text-sm text-[#68746E]">
          <div>
            Menampilkan <strong className="text-[#1D2722] font-bold">{umkmList.length}</strong> usaha terdaftar
            {hasActiveFilters && " dengan filter aktif"}
          </div>

          {hasActiveFilters && (
            <Link
              href="/jelajahi"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD643F] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Semua Filter</span>
            </Link>
          )}
        </div>

        {/* Hasil Katalog */}
        {umkmList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {umkmList.map((item) => (
              <UmkmCard
                key={item.id}
                slug={item.slug}
                name={item.name}
                summary={item.summary}
                coverImage={item.coverImage}
                logoImage={item.logoImage}
                categoryName={item.categoryName}
                locationHamlet={item.locationHamlet}
                locationVillage={item.locationVillage}
                totalProducts={item.totalProducts}
                featured={item.featured}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-[#DDE3DF] p-10 sm:p-16 text-center max-w-lg mx-auto space-y-4 my-8">
            <div className="w-16 h-16 rounded-2xl bg-[#E6F1EA] text-[#1C6244] flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8 text-[#BD643F]" />
            </div>
            <h3 className="text-xl font-bold text-[#123B2A]">
              Tidak Ada UMKM Ditemukan
            </h3>
            <p className="text-sm text-[#68746E] leading-relaxed">
              Tidak ada data usaha atau produk yang cocok dengan kriteria pencarian Anda. Coba gunakan kata kunci lain atau reset filter.
            </p>
            <div className="pt-2">
              <Link
                href="/jelajahi"
                className="inline-flex items-center gap-2 bg-[#1C6244] text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-[#174C36] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tampilkan Semua UMKM</span>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
