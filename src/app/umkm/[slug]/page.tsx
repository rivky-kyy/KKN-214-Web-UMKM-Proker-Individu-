import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { ProductCard } from "@/components/public/ProductCard";
import { getPublicUmkmBySlug } from "@/domain/umkm/queries";
import { getHamletLabel } from "@/domain/umkm/hamlets";
import { buildWhatsAppLink, formatDateIndo, formatPhoneNumber } from "@/lib/utils/format";
import {
  BadgeCheck,
  MapPin,
  Clock,
  MessageCircle,
  Phone,
  Store,
  ChevronRight,
  ShieldCheck,
  Calendar,
} from "lucide-react";

interface UmkmDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: UmkmDetailPageProps) {
  const resolvedParams = await params;
  const data = await getPublicUmkmBySlug(resolvedParams.slug);
  if (!data) return { title: "UMKM Tidak Ditemukan" };

  return {
    title: `${data.name} — Etalase UMKM Desa Temon Wetan`,
    description: data.summary,
    openGraph: {
      title: `${data.name} — Etalase UMKM Desa Temon Wetan`,
      description: data.summary,
      images: data.coverImage ? [data.coverImage] : [],
    },
  };
}

export default async function UmkmDetailPage({ params }: UmkmDetailPageProps) {
  const resolvedParams = await params;
  const data = await getPublicUmkmBySlug(resolvedParams.slug);

  if (!data) {
    notFound();
  }

  // Cari kontak WhatsApp & Telepon utama
  const waContact = data.contacts.find((c) => c.type === "whatsapp");
  const phoneContact = data.contacts.find((c) => c.type === "phone");

  const waLink = waContact ? buildWhatsAppLink(waContact.value, data.name) : null;
  const phoneLink = phoneContact ? `tel:${phoneContact.value}` : null;

  const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 pb-16">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-muted" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-teal-official">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/jelajahi" className="hover:text-teal-official">
                Jelajahi
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-ink font-semibold truncate max-w-[200px]">
                {data.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Cover Banner */}
        <div className="relative h-48 sm:h-72 lg:h-80 w-full bg-teal-deep overflow-hidden">
          {data.coverImage ? (
            <Image
              src={data.coverImage}
              alt={`Sampul ${data.name}`}
              fill
              priority
              className="object-cover opacity-90"
            />
          ) : (
            <div className="w-full h-full bg-teal-deep flex items-center justify-center">
              <Store className="w-16 h-16 text-teal-light/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Header Profil & Quick Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-16 sm:-mt-20 z-10">
          <div className="bg-white rounded-3xl border border-line p-6 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">
              {/* Logo / Avatar */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-teal-light border-2 border-white shadow-sm overflow-hidden shrink-0">
                {data.logoImage ? (
                  <Image
                    src={data.logoImage}
                    alt={`Logo ${data.name}`}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-teal-official">
                    <Store className="w-10 h-10" />
                  </div>
                )}
              </div>

              {/* Info Header */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-light text-teal-dark text-xs font-bold">
                    {data.categoryName || "UMKM Desa"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-dark bg-emerald-light border border-emerald-official/20 px-2 py-0.5 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-official" />
                    <span>Terverifikasi Resmi Desa</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
                  {data.name}
                </h1>

                <p className="text-sm text-muted max-w-xl">
                  {data.summary}
                </p>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              {waLink && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-official hover:bg-emerald-dark text-white px-6 py-3 rounded-xl text-sm font-bold shadow-xs transition-colors w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              )}

              {phoneLink && (
                <a
                  href={phoneLink}
                  className="inline-flex items-center justify-center gap-2 bg-surface-muted hover:bg-teal-light text-ink px-4 py-3 rounded-xl text-sm font-bold transition-colors w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 text-teal-official" />
                  <span>Telepon</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Konten Utama: 2 Kolom (Grid Produk & Sidebar Info) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Kolom Kiri: Produk & Cerita Usaha */}
            <div className="lg:col-span-8 space-y-10">
              {/* Bagian 1: Daftar Produk */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-ink">
                      Etalase Produk ({data.products.length})
                    </h2>
                    <p className="text-xs sm:text-sm text-muted">
                      Seluruh produk yang diproduksi dan dijual oleh {data.name}.
                    </p>
                  </div>
                </div>

                {data.products.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                    {data.products.map((prod) => (
                      <ProductCard
                        key={prod.id}
                        slug={prod.slug}
                        name={prod.name}
                        priceType={prod.priceType}
                        priceAmount={prod.priceAmount}
                        availability={prod.availability}
                        imageUrl={prod.imageUrl}
                        umkmName={data.name}
                        umkmSlug={data.slug}
                        categoryName={data.categoryName}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-8 bg-white rounded-2xl border border-line text-center text-sm text-muted">
                    Belum ada produk aktif yang ditampilkan.
                  </div>
                )}
              </section>

              {/* Bagian 2: Tentang / Cerita Usaha */}
              <section className="bg-white rounded-3xl border border-line p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-bold text-ink">
                  Tentang Usaha Ini
                </h2>
                <div className="text-sm sm:text-base text-ink leading-relaxed whitespace-pre-line">
                  {data.description}
                </div>
              </section>
            </div>

            {/* Kolom Kanan: Sidebar Informasi (Alamat, Jam Buka, Info Verifikasi) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Kartu Informasi Lokasi & Kontak */}
              <div className="bg-white rounded-3xl border border-line p-6 space-y-6 shadow-xs">
                <h3 className="text-lg font-bold text-ink border-b border-line pb-3">
                  Informasi Usaha
                </h3>

                {/* Alamat */}
                {data.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-official shrink-0 mt-0.5" />
                    <div className="space-y-1 text-sm">
                      <span className="block font-bold text-ink">
                        Alamat Usaha
                      </span>
                      <p className="text-muted leading-relaxed">
                        {data.addressPublic
                          ? data.location.addressLine
                          : `Wilayah ${data.location.hamlet || data.location.village}`}
                      </p>
                      {data.location.hamlet && (
                        <span className="inline-block text-xs font-semibold bg-teal-light text-teal-dark px-2.5 py-1 rounded-md mt-1">
                          Dukuh {getHamletLabel(data.location.hamlet)}, {data.location.village || "Desa Temon Wetan"}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Kontak Terdaftar */}
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-teal-official shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <span className="block font-bold text-ink">
                      Nomor Telepon / WhatsApp
                    </span>
                    {data.contacts.map((cnt) => (
                      <p key={cnt.id} className="text-muted">
                        {formatPhoneNumber(cnt.value)} ({cnt.type.toUpperCase()})
                      </p>
                    ))}
                  </div>
                </div>

                {/* Jam Operasional */}
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-official shrink-0 mt-0.5" />
                  <div className="space-y-2 text-sm w-full">
                    <span className="block font-bold text-ink">
                      Jam Operasional
                    </span>
                    <div className="space-y-1 text-xs">
                      {data.businessHours.map((bh) => (
                        <div
                          key={bh.id}
                          className="flex items-center justify-between text-muted"
                        >
                          <span className="font-medium">{dayNames[bh.dayOfWeek]}</span>
                          <span>
                            {bh.isClosed
                              ? "Tutup"
                              : `${bh.opensAt || "08:00"} - ${bh.closesAt || "17:00"}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tanggal Pembaruan */}
                <div className="pt-4 border-t border-line flex items-center gap-2 text-xs text-muted">
                  <Calendar className="w-4 h-4 text-teal-official" />
                  <span>
                    Terakhir diperbarui: {formatDateIndo(data.updatedAt)}
                  </span>
                </div>
              </div>

              {/* Jaminan Verifikasi Desa */}
              <div className="bg-teal-light/60 rounded-2xl p-5 border border-teal-official/20 space-y-2 text-xs text-teal-deep">
                <div className="flex items-center gap-2 font-bold text-sm text-teal-dark">
                  <ShieldCheck className="w-5 h-5 text-emerald-official shrink-0" />
                  <span>Profil Terverifikasi Desa</span>
                </div>
                <p className="leading-relaxed text-muted">
                  Usaha ini telah diperiksa identitas dan kelayakan produknya oleh tim pengelola katalog Kalurahan Temon Wetan. Transaksi dilakukan langsung secara aman antara pembeli dan penjual.
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* Floating Mobile WhatsApp CTA */}
        {waLink && (
          <div className="md:hidden fixed bottom-16 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-line z-40">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-emerald-official hover:bg-emerald-dark text-white font-bold rounded-2xl shadow-md text-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Tanya Penjual via WhatsApp</span>
            </a>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
