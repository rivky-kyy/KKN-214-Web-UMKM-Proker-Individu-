import Link from "next/link";
import Image from "next/image";
import { formatRupiah } from "@/lib/utils/format";
import { Store, MessageCircleQuestion } from "lucide-react";

export interface ProductCardProps {
  slug: string;
  name: string;
  priceType: "fixed" | "from" | "contact";
  priceAmount?: number | null;
  availability: "available" | "unavailable" | "preorder";
  imageUrl?: string | null;
  umkmName?: string | null;
  umkmSlug?: string | null;
  categoryName?: string | null;
}

export function ProductCard({
  slug,
  name,
  priceType,
  priceAmount,
  availability,
  imageUrl,
  umkmName,
  umkmSlug,
  categoryName,
}: ProductCardProps) {
  const fallbackImage =
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80";

  const availabilityLabels = {
    available: { label: "Tersedia", bg: "bg-emerald-light text-emerald-dark border border-emerald-official/20" },
    unavailable: { label: "Habis", bg: "bg-gray-100 text-gray-600 border border-gray-200" },
    preorder: { label: "Pre-Order", bg: "bg-gold-light text-gold-dark border border-gold-official/20" },
  };

  const statusBadge = availabilityLabels[availability] || availabilityLabels.available;

  return (
    <article className="group bg-white rounded-2xl border border-line hover:border-teal-official shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden">
      {/* Container Foto 1:1 */}
      <Link
        href={`/produk/${slug}`}
        className="relative block aspect-square overflow-hidden bg-surface-muted"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={imageUrl || fallbackImage}
          alt={`Foto produk ${name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadge.bg}`}>
            {statusBadge.label}
          </span>
        </div>
      </Link>

      {/* Konten Produk */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          {/* Identitas Penjual */}
          {umkmName && (
            <div className="flex items-center gap-1 text-xs text-muted truncate">
              <Store className="w-3.5 h-3.5 text-teal-official shrink-0" />
              <Link
                href={umkmSlug ? `/umkm/${umkmSlug}` : "#"}
                className="hover:underline truncate hover:text-teal-official"
              >
                {umkmName}
              </Link>
            </div>
          )}

          {/* Nama Produk */}
          <h3 className="text-base font-bold text-ink group-hover:text-teal-official transition-colors line-clamp-2 leading-snug">
            <Link href={`/produk/${slug}`} className="focus-visible:outline-none">
              {name}
            </Link>
          </h3>
        </div>

        {/* Harga & Tindakan */}
        <div className="pt-2 border-t border-line/60 flex items-center justify-between gap-2">
          <div>
            <span className="block text-[11px] text-muted font-medium">
              {priceType === "from" ? "Mulai dari" : priceType === "contact" ? "Harga" : "Harga Satuan"}
            </span>
            <span className="text-base font-bold text-gold-official">
              {priceType === "contact" ? "Tanya Penjual" : formatRupiah(priceAmount)}
            </span>
          </div>

          <Link
            href={`/produk/${slug}`}
            className="p-2 rounded-xl bg-teal-light hover:bg-teal-official text-teal-official hover:text-white transition-colors"
            title="Lihat detail dan hubungi penjual"
            aria-label={`Tanya produk ${name}`}
          >
            <MessageCircleQuestion className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
