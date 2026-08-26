import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { OFFICIAL_HAMLET_NAMES } from "@/domain/umkm/hamlets";
import Link from "next/link";
import {
  Store,
  ShieldCheck,
  Sparkles,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  Building,
  ChevronRight,
  HeartHandshake,
  MessageCircle,
  ShoppingBag,
  BadgeCheck,
  Compass,
  PlusCircle,
} from "lucide-react";

export const metadata = {
  title: "Tentang Program — Etalase UMKM Kalurahan Temon Wetan",
  description:
    "Inisiatif digitalisasi dan etalase promosi UMKM lokal Kalurahan Temon Wetan, Kapanewon Temon, Kabupaten Kulon Progo.",
};

export default function TentangProgramPage() {
  const pillars = [
    {
      icon: Store,
      title: "Promosi Usaha Tanpa Biaya (100% Gratis)",
      desc: "Pelaku UMKM di wilayah Temon Wetan dapat mendaftarkan usaha dan memajang seluruh produknya secara gratis tanpa dipungut biaya apapun.",
    },
    {
      icon: ShieldCheck,
      title: "Verifikasi Resmi Kalurahan",
      desc: "Setiap profil dan produk usaha diperiksa langsung oleh perangkat desa untuk menjamin keaslian, transparansi, dan keamanan bagi calon pembeli.",
    },
    {
      icon: MessageCircle,
      title: "Transaksi Langsung Tanpa Potongan",
      desc: "Calon pembeli terhubung langsung ke nomor WhatsApp penjual. Tidak ada potongan komisi aplikasi, seluruh keuntungan 100% milik pengusaha lokal.",
    },
    {
      icon: Users,
      title: "Mencakup Seluruh 7 Pedukuhan",
      desc: "Memberdayakan potensi khas dari dusun Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, hingga Kaliwangan secara merata.",
    },
  ];

  const stepsBuyer = [
    {
      num: "1",
      title: "Jelajahi Katalog UMKM",
      desc: "Cari produk kebutuhan Anda berdasarkan nama, kategori usaha, atau wilayah dusun di Temon Wetan.",
    },
    {
      num: "2",
      title: "Lihat Rincian & Harga",
      desc: "Periksa foto produk, deskripsi bahan, variasi harga, serta alamat tempat usaha beroperasi.",
    },
    {
      num: "3",
      title: "Pesan Langsung ke Penjual",
      desc: "Klik tombol WhatsApp untuk langsung terhubung dan memesan produk tanpa perantara.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7FAFC]">
      <Header />

      <main className="flex-1 space-y-16 pb-16">
        {/* HERO SECTION 2-KOLOM (KIRI & KANAN PROPORSIONAL) */}
        <section className="bg-gradient-to-b from-[#E6F7FA]/75 via-[#F1F9FB] to-[#F7FAFC] border-b border-line pt-8 pb-14 sm:pt-10 sm:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-muted">
              <Link href="/" className="hover:text-teal-official transition-colors">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-teal-dark font-bold">Tentang Program</span>
            </nav>

            {/* Grid 2 Kolom Kiri & Kanan */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Kolom Kiri: Teks Judul, Pengantar, & Tombol Aksi */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-light text-teal-dark text-xs font-bold border border-teal-official/25">
                  <Sparkles className="w-3.5 h-3.5 text-teal-official" />
                  <span>Program Inovasi Digitalisasi Kalurahan Temon Wetan</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-tight tracking-tight">
                  Mendorong Kemandirian & Pertumbuhan{" "}
                  <span className="text-teal-official">UMKM Temon Wetan</span>
                </h1>

                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                  Platform etalase digital resmi yang dirancang untuk mendokumentasikan, mempromosikan, dan memperluas jangkauan pasar produk lokal warga Kalurahan Temon Wetan, Kapanewon Temon, Kabupaten Kulon Progo.
                </p>

                {/* Tombol Aksi Cepat */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/jelajahi"
                    className="inline-flex items-center gap-2 bg-teal-official hover:bg-teal-dark text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-xs hover:shadow transition-all"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Jelajahi Produk & Usaha</span>
                  </Link>

                  <Link
                    href="/daftar"
                    className="inline-flex items-center gap-2 bg-white hover:bg-teal-light text-ink hover:text-teal-dark text-xs sm:text-sm font-bold px-6 py-3 rounded-xl border border-line transition-all"
                  >
                    <PlusCircle className="w-4 h-4 text-teal-official" />
                    <span>Daftarkan Usaha Gratis</span>
                  </Link>
                </div>
              </div>

              {/* Kolom Kanan: Kartu Profil Visual & Highlight Resmi */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-3xl border border-[#D8E5EB] shadow-md hover:shadow-lg transition-all p-6 sm:p-7 space-y-5 relative overflow-hidden">
                  {/* Dekorasi Aksen */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-light/50 rounded-full blur-2xl pointer-events-none" />

                  {/* Header Kartu */}
                  <div className="flex items-center gap-3 border-b border-line pb-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-official text-white flex items-center justify-center shadow-xs shrink-0">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-ink leading-tight">
                        Pemerintah Kalurahan Temon Wetan
                      </h3>
                      <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-gold-official shrink-0" />
                        <span>Kapanewon Temon, Kulon Progo, DIY</span>
                      </p>
                    </div>
                  </div>

                  {/* 3 Highlight Utama */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FBF7EE] border border-[#EFE5CD]">
                      <div className="w-8 h-8 rounded-xl bg-gold-light text-gold-dark flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-gold-official" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-ink">7 Wilayah Pedukuhan</h4>
                        <p className="text-[11px] text-muted leading-tight">
                          Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#E6F7FA] border border-[#C5EAF0]">
                      <div className="w-8 h-8 rounded-xl bg-white text-teal-official flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <BadgeCheck className="w-4 h-4 text-teal-official" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-ink">Verifikasi Resmi Desa</h4>
                        <p className="text-[11px] text-muted leading-tight">
                          Seluruh usaha terdaftar ditinjau langsung oleh pengelola desa demi kenyamanan pembeli.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                      <div className="w-8 h-8 rounded-xl bg-white text-emerald-official flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <MessageCircle className="w-4 h-4 text-emerald-official" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-ink">100% Langsung ke Penjual</h4>
                        <p className="text-[11px] text-muted leading-tight">
                          Pemesanan instan via WhatsApp tanpa potongan biaya perantara untuk pelaku usaha.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Kartu */}
                  <div className="pt-2 flex items-center justify-between text-[11px] text-muted font-medium border-t border-line">
                    <span className="flex items-center gap-1 text-emerald-dark font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-official" />
                      Platform Aktif & Terpadu
                    </span>
                    <span>Portal Resmi Desa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: LATAR BELAKANG & TUJUAN UTAMA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-official">
                <HeartHandshake className="w-4 h-4" />
                <span>Latar Belakang & Visi Program</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink leading-snug">
                Menghubungkan Potensi Desa dengan Pasar yang Lebih Luas
              </h2>
              <div className="text-sm text-muted leading-relaxed space-y-3">
                <p>
                  Kalurahan Temon Wetan memiliki keberagaman potensi usaha masyarakat yang sangat potensial, mulai dari kuliner tradisional, kerajinan tangan, fesyen batik, hasil pertanian, hingga jasa lokal.
                </p>
                <p>
                  Program <strong>Etalase UMKM Desa</strong> hadir sebagai jembatan digital agar setiap unit usaha masyarakat dapat memiliki profil bisnis profesional yang mudah dicari secara online oleh masyarakat umum, wisatawan, maupun instansi.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-ink">
                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-line shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-official" />
                  <span>Dikelola Pemerintah Desa</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-line shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-official" />
                  <span>100% Milik Warga</span>
                </div>
              </div>
            </div>

            {/* 4 Kartu Pilar Nilai Utama */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pil, idx) => {
                const Icon = pil.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-2xl border border-line hover:border-teal-official shadow-xs hover:shadow-md transition-all space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-official flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-ink">{pil.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{pil.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: CAKUPAN 7 WILAYAH PEDUKUHAN */}
        <section className="bg-teal-deep text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-dark text-teal-light text-xs font-bold border border-teal-official/30">
                Wilayah Administratif Kalurahan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Mencakup 7 Pedukuhan Resmi
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Seluruh unit usaha dari 7 dusun di bawah naungan Pemerintah Kalurahan Temon Wetan terintegrasi dalam satu platform direktori terpusat.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {OFFICIAL_HAMLET_NAMES.map((name, idx) => (
                <div
                  key={name}
                  className="bg-teal-dark/60 border border-teal-official/25 rounded-2xl p-4 text-center hover:bg-teal-dark transition-colors flex flex-col items-center justify-center space-y-1.5"
                >
                  <MapPin className="w-4 h-4 text-gold-official" />
                  <span className="text-xs font-semibold text-teal-light/70">Dusun {idx + 1}</span>
                  <h4 className="text-sm font-bold text-white">{name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CARA KERJA SISTEM */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-official">
              Alur & Panduan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">
              Cara Berbelanja & Terhubung dengan Penjual
            </h2>
            <p className="text-xs sm:text-sm text-muted">
              Kemudahan berbelanja tanpa perlu instalasi aplikasi tambahan atau pendaftaran akun rumit bagi pembeli.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stepsBuyer.map((st) => (
              <div
                key={st.num}
                className="bg-white p-6 rounded-3xl border border-line shadow-xs hover:border-teal-official transition-all text-center space-y-4 flex flex-col items-center justify-between"
              >
                <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-official font-extrabold text-xl flex items-center justify-center shadow-2xs">
                  {st.num}
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-ink">{st.title}</h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: INFORMASI PEMERINTAH KALURAHAN */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-line p-6 sm:p-10 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light text-gold-dark text-xs font-bold border border-gold-official/30">
                <Building className="w-3.5 h-3.5 text-gold-official" />
                <span>Pusat Layanan Kalurahan</span>
              </div>
              <h2 className="text-2xl font-extrabold text-ink">
                Pemerintah Kalurahan Temon Wetan
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Pemerintah Kalurahan Temon Wetan siap memfasilitasi dan mendampingi warga masyarakat dalam pengembangan kewirausahaan dan pemanfaatan teknologi digital.
              </p>
              <div className="space-y-2 text-xs text-ink font-medium">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold-official shrink-0" />
                  <span>Kapanewon Temon, Kabupaten Kulon Progo, D.I. Yogyakarta</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal-official shrink-0" />
                  <span>Portal Resmi: temonwetan-kulonprogo.desa.id</span>
                </p>
              </div>
            </div>

            <div className="bg-[#FBF7EE] p-6 rounded-2xl border border-[#D8E5EB] space-y-4 text-center md:text-left">
              <h3 className="text-base font-bold text-[#00414F]">
                Ingin Mendaftarkan Usaha Anda?
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Bagi warga Kalurahan Temon Wetan yang memiliki usaha kuliner, kerajinan, perdagangan, atau jasa, daftarkan etalase produk Anda sekarang secara gratis.
              </p>
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 bg-teal-official hover:bg-teal-dark text-white text-xs font-bold px-6 py-3 rounded-xl shadow-xs transition-colors w-full sm:w-auto"
              >
                <span>Daftarkan UMKM Sekarang</span>
                <ArrowRight className="w-4 h-4" />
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
