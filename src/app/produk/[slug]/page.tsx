import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { ProductCard } from "@/components/public/ProductCard";
import { getPublicProductBySlug } from "@/domain/products/queries";
import { formatRupiah, buildWhatsAppLink, formatPhoneNumber } from "@/lib/utils/format";
import {
  ChevronRight,
  MessageCircle,
  Store,
  MapPin,
  ShieldCheck,
  Info,
  CheckCircle2,
  Phone,
} from "lucide-react";

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const resolvedParams = await params;
  const prod = await getPublicProductBySlug(resolvedParams.slug);
  if (!prod) return { title: "Produk Tidak Ditemukan" };

  return {
    title: `${prod.name} — ${prod.umkmName}`,
    description: prod.description,
    openGraph: {
      title: `${prod.name} — ${prod.umkmName}`,
      description: prod.description,
      images: prod.imageUrl ? [prod.imageUrl] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const resolvedParams = await params;
  const prod = await getPublicProductBySlug(resolvedParams.slug);

  if (!prod) {
    notFound();
  }

  // Kontak WhatsApp UMKM penjual
  const waContact = prod.contacts.find((c) => c.type === "whatsapp");
  const waLink = waContact
    ? buildWhatsAppLink(waContact.value, prod.umkmName, prod.name)
    : null;

  const availabilityLabels = {
    available: { label: "Stok Tersedia", bg: "bg-[#E6F1EA] text-[#1C6244]" },
    unavailable: { label: "Habis / Tidak Tersedia", bg: "bg-gray-100 text-gray-700" },
    preorder: { label: "Menerima Pesanan (Pre-Order)", bg: "bg-amber-100 text-amber-800" },
  };

  const statusBadge =
    availabilityLabels[prod.availability] || availabilityLabels.available;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 pb-20">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#DDE3DF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-xs sm:text-sm text-[#68746E]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#1C6244]">
                Beranda
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/jelajahi" className="hover:text-[#1C6244]">
                Jelajahi
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href={`/umkm/${prod.umkmSlug}`} className="hover:text-[#1C6244] truncate max-w-[150px]">
                {prod.umkmName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#1D2722] font-semibold truncate max-w-[200px]">
                {prod.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Konten Utama Detail Produk */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Kolom Kiri: Galeri Foto Produk 1:1 */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-[#F2EADB] border border-[#DDE3DF] shadow-sm">
                <Image
                  src={
                    prod.imageUrl ||
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"
                  }
                  alt={`Foto ${prod.name}`}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            {/* Kolom Kanan: Info Produk, Harga, CTA WhatsApp, Profil Penjual */}
            <div className="lg:col-span-6 space-y-6">
              {/* Kategori & Status Ketersediaan */}
              <div className="flex flex-wrap items-center gap-2">
                {prod.categoryName && (
                  <span className="px-3 py-1 rounded-full bg-[#E6F1EA] text-[#123B2A] text-xs font-bold">
                    {prod.categoryName}
                  </span>
                )}
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusBadge.bg}`}>
                  {statusBadge.label}
                </span>
              </div>

              {/* Judul Produk */}
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#123B2A] leading-tight">
                {prod.name}
              </h1>

              {/* Harga */}
              <div className="bg-white p-5 rounded-2xl border border-[#DDE3DF] shadow-xs flex items-baseline gap-3">
                <span className="text-xs font-bold text-[#68746E] uppercase">
                  {prod.priceType === "from" ? "Mulai dari" : "Harga"}
                </span>
                <span className="text-3xl font-extrabold text-[#BD643F]">
                  {prod.priceType === "contact" ? "Tanya Penjual" : formatRupiah(prod.priceAmount)}
                </span>
              </div>

              {/* Deskripsi Produk */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#68746E]">
                  Deskripsi Produk
                </h3>
                <div className="text-sm sm:text-base text-[#1D2722] leading-relaxed whitespace-pre-line bg-white p-5 rounded-2xl border border-[#DDE3DF]">
                  {prod.description}
                </div>
              </div>

              {/* Varian jika ada */}
              {prod.variants.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#68746E]">
                    Pilihan Varian / Ukuran
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {prod.variants.map((v) => (
                      <div
                        key={v.id}
                        className="px-4 py-2 rounded-xl bg-white border border-[#DDE3DF] text-sm font-medium text-[#1D2722]"
                      >
                        <span>{v.name}</span>
                        {v.priceAmount && (
                          <span className="ml-2 font-bold text-[#BD643F]">
                            ({formatRupiah(v.priceAmount)})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Kontak WhatsApp */}
              <div className="space-y-3 pt-2">
                {waLink ? (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-[#1C6244] hover:bg-[#174C36] text-white text-base font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    <MessageCircle className="w-6 h-6" />
                    <span>Tanya Ketersediaan via WhatsApp</span>
                  </a>
                ) : (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-800">
                    Nomor WhatsApp usaha ini sedang diperbarui oleh pemilik. Silakan kunjungi alamat etalase secara langsung.
                  </div>
                )}

                {/* Catatan Transaksi Langsung Sesuai Invariant 4 */}
                <div className="flex items-start gap-2 text-xs text-[#68746E] p-3 rounded-xl bg-[#F2EADB]">
                  <Info className="w-4 h-4 text-[#1C6244] shrink-0 mt-0.5" />
                  <span>
                    Transaksi dan pengiriman disepakati langsung antara Anda dan pihak UMKM. Website tidak memungut biaya atau komisi.
                  </span>
                </div>
              </div>

              {/* Kartu Profil UMKM Penjual */}
              <div className="pt-6 border-t border-[#DDE3DF]">
                <div className="bg-white p-5 rounded-2xl border border-[#DDE3DF] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#68746E]">
                      Dijual Oleh
                    </span>
                    <Link
                      href={`/umkm/${prod.umkmSlug}`}
                      className="text-xs font-bold text-[#1C6244] hover:underline flex items-center gap-1"
                    >
                      <span>Lihat Etalase Toko</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-xl bg-[#E6F1EA] overflow-hidden shrink-0">
                      {prod.umkmLogoImage ? (
                        <Image
                          src={prod.umkmLogoImage}
                          alt={prod.umkmName}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#1C6244]">
                          <Store className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#123B2A]">
                        {prod.umkmName}
                      </h4>
                      {prod.location && (
                        <p className="text-xs text-[#68746E] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#BD643F]" />
                          <span>{prod.location.hamlet || prod.location.village}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bagian: Produk Lain dari UMKM yang Sama */}
          {prod.otherProducts.length > 0 && (
            <section className="mt-16 pt-10 border-t border-[#DDE3DF] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#123B2A]">
                    Produk Lain dari {prod.umkmName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#68746E]">
                    Pilihan produk lain yang tersedia di etalase ini.
                  </p>
                </div>
                <Link
                  href={`/umkm/${prod.umkmSlug}`}
                  className="text-xs sm:text-sm font-bold text-[#1C6244] hover:underline"
                >
                  Lihat Semua
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {prod.otherProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    slug={p.slug}
                    name={p.name}
                    priceType={p.priceType}
                    priceAmount={p.priceAmount}
                    availability={p.availability}
                    imageUrl={p.imageUrl}
                    umkmName={prod.umkmName}
                    umkmSlug={prod.umkmSlug}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Floating Mobile WhatsApp CTA */}
        {waLink && (
          <div className="md:hidden fixed bottom-16 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-[#DDE3DF] z-40">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#1C6244] text-white font-bold rounded-2xl shadow-md text-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Tanya Produk via WhatsApp</span>
            </a>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
