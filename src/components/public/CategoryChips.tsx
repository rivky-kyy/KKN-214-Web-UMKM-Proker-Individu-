"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Utensils,
  Coffee,
  Palette,
  Shirt,
  Leaf,
  Grid,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
}

interface CategoryChipsProps {
  categories: Category[];
  baseUrl?: string;
  activeSlug?: string;
}

function CategoryChipsContent({
  categories,
  baseUrl = "/jelajahi",
  activeSlug,
}: CategoryChipsProps) {
  const searchParams = useSearchParams();
  const currentCategory = activeSlug || searchParams.get("category") || "";

  const iconMap: Record<string, any> = {
    Utensils,
    Coffee,
    Palette,
    Shirt,
    Leaf,
  };

  return (
    <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
      {/* Chip "Semua Kategori" */}
      <Link
        href={baseUrl}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
          currentCategory === ""
            ? "bg-teal-official text-white shadow-sm"
            : "bg-white text-ink border border-line hover:border-teal-official hover:bg-teal-light"
        }`}
      >
        <Grid className="w-4 h-4" />
        <span>Semua Kategori</span>
      </Link>

      {/* Kategori Dinamis */}
      {categories.map((cat) => {
        const IconComponent = cat.icon && iconMap[cat.icon] ? iconMap[cat.icon] : Leaf;
        const isActive = currentCategory === cat.slug;

        return (
          <Link
            key={cat.id}
            href={`${baseUrl}?category=${encodeURIComponent(cat.slug)}`}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
              isActive
                ? "bg-teal-official text-white shadow-sm"
                : "bg-white text-ink border border-line hover:border-teal-official hover:bg-teal-light"
            }`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{cat.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function CategoryChips(props: CategoryChipsProps) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
          <div className="h-10 w-28 bg-surface-muted rounded-full animate-pulse" />
          <div className="h-10 w-32 bg-surface-muted rounded-full animate-pulse" />
          <div className="h-10 w-36 bg-surface-muted rounded-full animate-pulse" />
        </div>
      }
    >
      <CategoryChipsContent {...props} />
    </Suspense>
  );
}
