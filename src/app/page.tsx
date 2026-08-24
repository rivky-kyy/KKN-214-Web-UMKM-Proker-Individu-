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
  Store,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export const revalidate = 60; // ISR revalidate setiap 60 detik

export default async function HomePage() {
  const [umkmList, categories] = await Promise.all([
    getPublicUmkmList({ limit: 12 }),
    getActiveCategories(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero Banner & Quick Search */}
        <section className="relative bg-gradient-to-b from-[#F2EADB] to-[#FBF7EE] border-b border-[#DDE3DF] pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F1EA] text-[#123B2A] border border-[#1C6244]/20 text-xs sm:text-sm font-bold shadow-xs">
                <Sparkles className="w-4 h-4 text-[#1C6244]" />
                <span>ETALASE DIGITAL USAHA LOKAL DESA</span>
              </div>

              {/* H1 Title */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#123B2A] tracking-tight leading-[1.15]">
                Dukung Usaha Warga, <br className="hidden sm:inline" />
                <span className="text-[#1C6244]">Beli Produk Langsung dari Desa</span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-[#68746E] leading-relaxed max-w-2xl mx-auto">
                Temukan aneka kuliner lezat, kain batik tradisional, kopi pegunungan, madu hutan, dan kerajinan khas desa langsung dari para pelaku UMKM terverifikasi.
              </p>

              {/* Search Bar Form */}
              <div className="pt-2 max-w-2xl mx-auto">
                <form
                  action="/jelajahi"
                  method="GET"
                  className="bg-white p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-[#DDE3DF] shadow-md hover:border-[#1C6244] transition-all flex flex-col sm:flex-row items-center gap-2"
                >
                  <div className="flex items-center gap-3 w-full px-3 py-2">
                    <Search className="w-5 h-5 text-[#68746E] shrink-0" />
                    <input
                      type="text"
                      name="q"
                      placeholder="Cari nama usaha atau produk desa (misal: keripik, batik, kopi)..."
                      className="w-full bg-transparent text-sm sm:text-base text-[#1D2722] placeholder:text-[#68746E] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1C6244] hover:bg-[#174C36] text-white px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm font-bold shadow-sm transition-all shrink-0"
                  >
                    <span>Cari Sekarang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Metric stats counter */}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-[#68746E]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1C6244]" />
                  <span>100% Usaha Terverifikasi</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#1C6244]" />
                  <span>Kontak Langsung Tanpa Perantara</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Kategori Pilihan */}
        <section className="py-10 border-b border-[#DDE3DF] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#123B2A]">
                Pilih Berdasarkan Kategori
              </h2>
              <Link
                href="/jelajahi"
                className="text-xs sm:text-sm font-bold text-[#1C6244] hover:underline flex items-center gap-1"
              >
                <span>Lihat Semua</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <CategoryChips categories={categories} />
          </div>
        </section>

        {/* Section 3: Katalog Usaha & Produk Warga Desa (Satu Bagian Terpadu) */}
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#BD643F]">
                Katalog Warga Desa
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B2A] mt-1">
                Etalase Usaha & Produk Temon Wetan
              </h2>
              <p className="text-sm text-[#68746E] mt-1">
                Temukan aneka usaha lokal dan produk olahan warga dari seluruh dukuh di Desa Temon Wetan. Hubungi langsung penjual tanpa perantara.
              </p>
            </div>
            <Link
              href="/jelajahi"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1C6244] hover:text-white py-2.5 px-4 rounded-xl bg-[#E6F1EA] hover:bg-[#1C6244] transition-all self-start sm:self-auto shadow-xs"
            >
              <span>Jelajahi Semua & Filter Dukuh</span>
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
            <span className="text-xs font-bold uppercase tracking-wider text-[#BD643F]">
              Mudah & Praktis
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B2A]">
              Cara Berbelanja di Etalase Desa
            </h2>
            <p className="text-sm text-[#68746E]">
              Tidak perlu repot membuat akun. Cukup tiga langkah sederhana untuk terhubung dengan penjual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-[#DDE3DF] shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F1EA] text-[#1C6244] font-extrabold text-lg flex items-center justify-center mx-auto">
                1
              </div>
              <h3 className="text-lg font-bold text-[#1D2722]">Temukan Usaha & Produk</h3>
              <p className="text-sm text-[#68746E] leading-relaxed">
                Jelajahi etalase berdasarkan nama, kategori, atau wilayah dusun yang ada di desa.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#DDE3DF] shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F1EA] text-[#1C6244] font-extrabold text-lg flex items-center justify-center mx-auto">
                2
              </div>
              <h3 className="text-lg font-bold text-[#1D2722]">Lihat Detail & Harga</h3>
              <p className="text-sm text-[#68746E] leading-relaxed">
                Periksa ketersediaan produk, deskripsi bahan, varian, dan jam operasional toko.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#DDE3DF] shadow-xs text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F1EA] text-[#1C6244] font-extrabold text-lg flex items-center justify-center mx-auto">
                3
              </div>
              <h3 className="text-lg font-bold text-[#1D2722]">Hubungi Langsung Penjual</h3>
              <p className="text-sm text-[#68746E] leading-relaxed">
                Klik tombol WhatsApp untuk langsung mengirim pesan pre-formatted atau kunjungi alamat usahanya.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Banner Ajak Pelaku Usaha Mendaftar */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#174C36] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-4 text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1C6244] text-[#E6F1EA] text-xs font-bold">
                Bagi Pelaku Usaha Desa
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                Punya Usaha di Desa? Daftarkan Etalase Anda Sekarang!
              </h2>
              <p className="text-[#DDE3DF] text-sm sm:text-base leading-relaxed">
                Tampilkan produk Anda secara online agar lebih mudah ditemukan warga desa dan wisatawan. Pendaftaran gratis dan mudah dilakukan langsung dari HP.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 bg-[#FBF7EE] hover:bg-white text-[#123B2A] text-sm sm:text-base font-bold px-8 py-4 rounded-2xl shadow-md transition-all text-center"
              >
                <span>Daftarkan Usaha Gratis</span>
                <ArrowRight className="w-5 h-5 text-[#1C6244]" />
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
