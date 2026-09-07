import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { UmkmCard } from "@/components/public/UmkmCard";
import { CategoryChips } from "@/components/public/CategoryChips";
import { getPublicUmkmList } from "@/domain/umkm/queries";
import { getActiveCategories } from "@/domain/categories/queries";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  ChevronRight,
  ShoppingBag,
  Store,
  MapPin
} from "lucide-react";

export const revalidate = 60; // ISR revalidate setiap 60 detik

export default async function HomePage() {
  const [umkmList, categories] = await Promise.all([
    getPublicUmkmList({ limit: 12 }),
    getActiveCategories(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero Banner & Quick Search */}
        <section className="relative bg-gradient-to-b from-teal-official/10 via-teal-light/40 to-surface border-b border-line pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-light text-teal-dark border border-teal-official/20 text-xs sm:text-sm font-bold shadow-xs">
                <Sparkles className="w-4 h-4 text-teal-official" />
                <span>ETALASE DIGITAL RESMI DESA TEMON WETAN</span>
              </div>

              {/* H1 Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight leading-[1.15]">
                Dukung Usaha Warga, <br className="hidden sm:inline" />
                <span className="text-teal-official">Beli Produk Langsung dari Desa</span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mx-auto">
                Temukan aneka kuliner khas, produk olahan pertanian, kerajinan tangan, dan aneka jasa warga langsung dari para pelaku UMKM Kalurahan Temon Wetan.
              </p>

              {/* Search Bar Form (Desain ala Food Delivery Search Bar) */}
              <div className="pt-2 max-w-2xl mx-auto">
                <form
                  action="/jelajahi"
                  method="GET"
                  className="bg-white p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-line shadow-lg hover:border-teal-official transition-all flex flex-col sm:flex-row items-center gap-2"
                >
                  <div className="flex items-center gap-3 w-full px-3 py-2">
                    <Search className="w-5 h-5 text-teal-official shrink-0" />
                    <input
                      type="text"
                      name="q"
                      placeholder="Cari geblek, keripik pisang, batik, atau warung..."
                      className="w-full bg-transparent text-sm sm:text-base text-ink placeholder:text-muted focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-official hover:bg-teal-dark text-white px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm font-bold shadow-sm transition-all shrink-0"
                  >
                    <span>Cari Sekarang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Metric stats counter */}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-muted">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-official" />
                  <span>100% Usaha Terverifikasi Desa</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-teal-official" />
                  <span>Kontak WhatsApp Direct Penjual</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Kategori Pilihan */}
        <section className="py-10 border-b border-line bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Pilih Berdasarkan Kategori
              </h2>
              <Link
                href="/jelajahi"
                className="text-xs sm:text-sm font-bold text-teal-official hover:underline flex items-center gap-1"
              >
                <span>Lihat Semua</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <CategoryChips categories={categories} />
          </div>
        </section>

        {/* SECTION TAMBAHAN: Banner Promo Promo/Highlight ala GoFood */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-gold-official to-amber-600 text-white p-6 sm:p-10 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left z-10">
              <span className="bg-white/20 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Produk Lokal Unggulan
              </span>
              <h3 className="text-2xl sm:text-3xl font-black">
                Beli Langsung dari 200+ Usaha Warga Desa
              </h3>
              <p className="text-xs sm:text-sm text-amber-100 max-w-lg">
                Nikmati olahan khas dari 7 pedukuhan di Kalurahan Temon Wetan. Pesan gampang tanpa biaya tambahan!
              </p>
            </div>
            <div className="shrink-0 z-10">
              <Link
                href="/jelajahi"
                className="bg-white text-amber-700 hover:bg-amber-50 font-bold px-6 py-3.5 rounded-2xl shadow-sm transition-all inline-flex items-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-amber-600" />
                <span>Jelajahi Katalog</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 3: Katalog Usaha & Produk Warga Desa */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-official">
                Katalog Warga Desa
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mt-1">
                Etalase Usaha & Produk Temon Wetan
              </h2>
              <p className="text-sm text-muted mt-1">
                Temukan aneka usaha lokal dan produk olahan warga dari seluruh dusun di Desa Temon Wetan. Hubungi langsung penjual tanpa perantara.
              </p>
            </div>
            <Link
              href="/jelajahi"
              className="inline-flex items-center gap-2 text-sm font-bold text-teal-official hover:text-white py-2.5 px-4 rounded-xl bg-teal-light hover:bg-teal-official transition-all self-start sm:self-auto shadow-xs"
            >
              <span>Jelajahi Semua & Filter Dusun</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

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
                featured={false}
              />
            ))}
          </div>
        </section>

        {/* Section 5: Cara Menggunakan (3 Langkah Sederhana) */}
        <section id="tentang" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-official">
              Mudah & Praktis
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">
              Cara Berbelanja di Etalase Desa
            </h2>
            <p className="text-sm text-muted">
              Tidak perlu repot membuat akun. Cukup tiga langkah sederhana untuk terhubung langsung dengan penjual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-official font-extrabold text-lg flex items-center justify-center mx-auto">
                1
              </div>
              <h3 className="text-lg font-bold text-ink">Temukan Usaha & Produk</h3>
              <p className="text-sm text-muted leading-relaxed">
                Jelajahi etalase berdasarkan nama, kategori, atau wilayah dusun yang ada di desa.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-official font-extrabold text-lg flex items-center justify-center mx-auto">
                2
              </div>
              <h3 className="text-lg font-bold text-ink">Lihat Detail & Harga</h3>
              <p className="text-sm text-muted leading-relaxed">
                Periksa ketersediaan produk, deskripsi usaha, foto produk, dan jam operasional toko.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-line shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-official font-extrabold text-lg flex items-center justify-center mx-auto">
                3
              </div>
              <h3 className="text-lg font-bold text-ink">Hubungi Langsung Penjual</h3>
              <p className="text-sm text-muted leading-relaxed">
                Klik tombol WhatsApp untuk langsung mengirim pesan atau kunjungi alamat usahanya di desa.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Banner Ajak Pelaku Usaha Mendaftar */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-teal-deep rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-4 text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-dark text-teal-light text-xs font-bold border border-teal-official/30">
                Bagi Pelaku Usaha Desa
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                Punya Usaha di Temon Wetan? Daftarkan Etalase Anda Sekarang!
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Tampilkan produk Anda secara online agar lebih mudah ditemukan warga dan wisatawan. Pendaftaran gratis dan mudah dilakukan langsung dari HP.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-teal-light text-teal-deep text-sm sm:text-base font-bold px-8 py-4 rounded-2xl shadow-md transition-all text-center"
              >
                <span>Daftarkan Usaha Gratis</span>
                <ArrowRight className="w-5 h-5 text-teal-official" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
