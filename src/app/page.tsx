import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { getPublicUmkmList } from "@/domain/umkm/queries";
import { getActiveCategories } from "@/domain/categories/queries";
import {
  Search,
  MapPin,
  Sparkles,
  Store,
  ShoppingBag,
  ChevronRight,
  PhoneCall,
  ShieldCheck,
  Utensils,
  ShoppingBasket,
  Gift,
  Wrench
} from "lucide-react";

export const revalidate = 60;

export default async function HomePage() {
  const [umkmList, categories] = await Promise.all([
    getPublicUmkmList({ limit: 12 }),
    getActiveCategories(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-100 font-sans">
      <Header />

      <main className="flex-1 pb-16">
        {/* ================= 1. HERO BANNER ALA GOFOOD ================= */}
        <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white pt-8 pb-16 px-4 sm:px-6 rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
          {/* Accent decoration background */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
            {/* Location Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-white/20 text-teal-100 shadow-xs">
              <MapPin className="w-4 h-4 text-emerald-300" />
              <span>Kalurahan Temon Wetan, Kulon Progo</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Mau Pesan Apa Hari Ini di <br className="hidden sm:inline" />
              <span className="text-amber-300">Temon Wetan?</span>
            </h1>

            <p className="text-xs sm:text-base text-teal-100 max-w-xl mx-auto leading-relaxed">
              Jelajahi jajanan khas, kuliner lokal, hasil tani, dan jasa warga. Pesan langsung via WhatsApp tanpa perantara.
            </p>

            {/* Search Bar ala GoFood / ShopeeFood */}
            <div className="pt-2 max-w-2xl mx-auto">
              <form
                action="/jelajahi"
                method="GET"
                className="bg-white rounded-2xl sm:rounded-3xl p-2 shadow-2xl border border-slate-100 flex flex-col sm:flex-row items-center gap-2"
              >
                <div className="flex items-center gap-3 w-full px-3 py-2">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    name="q"
                    placeholder="Cari geblek, keripik pisang, warung, atau batik..."
                    className="w-full bg-transparent text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-xl sm:rounded-2xl font-extrabold text-sm transition-all shadow-md shrink-0 flex items-center justify-center gap-2"
                >
                  <span>Cari Produk</span>
                </button>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-teal-100/90 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>200+ UMKM Warga</span>
              </div>
              <div className="flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-amber-300" />
                <span>Langsung WA Penjual</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. CATEGORY CHIPS / BUBBLES ================= */}
        <section className="max-w-5xl mx-auto px-4 -mt-8 relative z-20">
          <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-lg border border-slate-100 flex items-center justify-around gap-2 overflow-x-auto scrollbar-none">
            <Link
              href="/jelajahi"
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-all shrink-0 group min-w-[68px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-xs">
                <Utensils className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-700">Kuliner</span>
            </Link>

            <Link
              href="/jelajahi"
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-all shrink-0 group min-w-[68px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-xs">
                <ShoppingBasket className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-700">Oleh-Oleh</span>
            </Link>

            <Link
              href="/jelajahi"
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-all shrink-0 group min-w-[68px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-xs">
                <Gift className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-700">Kerajinan</span>
            </Link>

            <Link
              href="/jelajahi"
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-slate-50 transition-all shrink-0 group min-w-[68px]"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shadow-xs">
                <Wrench className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-700">Jasa Desa</span>
            </Link>
          </div>
        </section>

        {/* ================= 3. PROMO BANNER BANNER HIGHLIGHT ================= */}
        <section className="max-w-5xl mx-auto px-4 mt-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6 sm:p-8 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center sm:text-left z-10">
              <span className="bg-white/20 text-[10px] sm:text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Produk Unggulan Desa
              </span>
              <h2 className="text-xl sm:text-3xl font-black leading-tight">
                Dukung 200+ UMKM Warga Temon Wetan
              </h2>
              <p className="text-xs sm:text-sm text-amber-100 max-w-md">
                Hubungi penjual langsung via WhatsApp. Bebas komisi dan biaya perantara!
              </p>
            </div>
            <div className="shrink-0 z-10">
              <Link
                href="/jelajahi"
                className="bg-white text-amber-700 font-extrabold px-6 py-3 rounded-2xl shadow-md hover:bg-amber-50 transition-all inline-flex items-center gap-2 text-xs sm:text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-amber-600" />
                <span>Lihat Semua Produk</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ================= 4. KATALOG UMKM (CARD STYLE SHOPEE FOOD) ================= */}
        <section className="max-w-5xl mx-auto px-4 mt-10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                <span>Pilihan UMKM Terpopuler</span>
                <Sparkles className="w-5 h-5 text-amber-500" />
              </h3>
              <p className="text-xs text-slate-500">Produk lokal asli dari 7 pedukuhan</p>
            </div>
            <Link
              href="/jelajahi"
              className="text-xs sm:text-sm font-bold text-teal-700 hover:underline flex items-center gap-1"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid UMKM Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {umkmList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group"
              >
                {/* Header Gambar */}
                <div className="relative h-44 w-full bg-slate-200 overflow-hidden">
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400 font-bold text-xs">
                      [Foto Usaha]
                    </div>
                  )}

                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-teal-800/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                    {item.categoryName || "UMKM Desa"}
                  </span>

                  {/* Location Badge */}
                  <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-xs">
                    <MapPin className="w-3 h-3 text-teal-600" />
                    <span>{item.locationHamlet || "Temon Wetan"}</span>
                  </span>
                </div>

                {/* Konten Card */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                      <Store className="w-3.5 h-3.5 text-amber-500" />
                      <span className="truncate">{item.locationVillage || "Kalurahan Temon Wetan"}</span>
                    </div>
                    <h4 className="font-extrabold text-slate-800 text-base group-hover:text-teal-700 transition-colors line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.summary || "Menyediakan berbagai produk berkualitas hasil olahan warga desa."}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">
                      {item.totalProducts || 0} Produk Tersedia
                    </span>

                    <Link
                      href={`/umkm/${item.slug}`}
                      className="bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-emerald-200"
                    >
                      <span>Lihat Detail</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
