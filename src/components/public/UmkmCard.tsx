import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, MapPin, Package, ArrowRight } from "lucide-react";

export interface UmkmCardProps {
  slug: string;
  name: string;
  summary: string;
  coverImage?: string | null;
  logoImage?: string | null;
  categoryName?: string | null;
  locationHamlet?: string | null;
  locationVillage?: string | null;
  totalProducts?: number;
  featured?: boolean;
}

export function UmkmCard({
  slug,
  name,
  summary,
  coverImage,
  logoImage,
  categoryName,
  locationHamlet,
  locationVillage,
  totalProducts = 0,
  featured = false,
}: UmkmCardProps) {
  const fallbackImage =
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80";

  return (
    <article className="group bg-white rounded-2xl border border-[#DDE3DF] hover:border-[#1C6244] shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden">
      {/* Container Foto 16:10 */}
      <Link
        href={`/umkm/${slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#F2EADB]"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={coverImage || fallbackImage}
          alt={`Foto etalase ${name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Badge Kategori */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {categoryName && (
            <span className="px-2.5 py-1 rounded-full bg-[#123B2A]/85 backdrop-blur-sm text-white text-xs font-semibold">
              {categoryName}
            </span>
          )}
        </div>
      </Link>

      {/* Konten Kartu */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Header Identitas & Verifikasi */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C6244] bg-[#E6F1EA] px-2 py-0.5 rounded-md">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>Terverifikasi Desa</span>
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#1D2722] group-hover:text-[#1C6244] transition-colors line-clamp-1 leading-snug">
            <Link href={`/umkm/${slug}`} className="focus-visible:outline-none">
              {name}
            </Link>
          </h3>

          <p className="text-sm text-[#68746E] line-clamp-2 leading-relaxed">
            {summary}
          </p>
        </div>

        {/* Metadata & Footer Kartu */}
        <div className="pt-3 border-t border-[#DDE3DF]/60 flex items-center justify-between text-xs text-[#68746E]">
          <div className="flex items-center gap-1 truncate max-w-[65%]">
            <MapPin className="w-3.5 h-3.5 text-[#BD643F] shrink-0" />
            <span className="truncate">
              {locationHamlet ? `${locationHamlet}, ${locationVillage || "Desa Mandiri"}` : locationVillage || "Desa Mandiri"}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0 font-medium text-[#1D2722]">
            <Package className="w-3.5 h-3.5 text-[#1C6244]" />
            <span>{totalProducts} Produk</span>
          </div>
        </div>

        {/* Tombol CTA */}
        <Link
          href={`/umkm/${slug}`}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F2EADB] hover:bg-[#1C6244] text-[#123B2A] hover:text-white text-sm font-semibold transition-all mt-2"
        >
          <span>Lihat Etalase</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
