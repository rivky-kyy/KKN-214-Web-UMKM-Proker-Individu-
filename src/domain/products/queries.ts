import { readRows } from "@/db";

function timestamp(value: Date | null): number {
  return value?.getTime() || 0;
}

/** Ambil daftar produk unggulan untuk Beranda. */
export async function getFeaturedProducts(limit = 6) {
  const [products, umkmRows, categories] = await Promise.all([
    readRows("products"),
    readRows("umkm"),
    readRows("categories"),
  ]);
  const activeUmkm = new Map(
    umkmRows.filter((item) => item.status === "active").map((item) => [item.id, item])
  );
  const categoriesById = new Map(categories.map((item) => [item.id, item]));

  return products
    .filter((product) => product.status === "active" && activeUmkm.has(product.umkmId))
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        timestamp(b.createdAt) - timestamp(a.createdAt)
    )
    .slice(0, limit)
    .map((product) => {
      const seller = activeUmkm.get(product.umkmId)!;
      const category = seller.primaryCategoryId
        ? categoriesById.get(seller.primaryCategoryId)
        : undefined;
      return {
        id: product.id,
        slug: product.slug,
        name: product.name,
        description: product.description,
        priceType: product.priceType,
        priceAmount: product.priceAmount,
        currency: product.currency,
        availability: product.availability,
        imageUrl: product.imageUrl,
        umkmId: seller.id,
        umkmName: seller.name,
        umkmSlug: seller.slug,
        categoryName: category?.name || null,
      };
    });
}

/** Ambil detail satu produk publik berdasarkan slug. */
export async function getPublicProductBySlug(slug: string) {
  const [products, umkmRows, categories, contacts, locations, variants] =
    await Promise.all([
      readRows("products"),
      readRows("umkm"),
      readRows("categories"),
      readRows("contacts"),
      readRows("locations"),
      readRows("productVariants"),
    ]);

  const product = products.find(
    (candidate) => candidate.slug === slug && candidate.status === "active"
  );
  if (!product) return null;
  const seller = umkmRows.find(
    (candidate) => candidate.id === product.umkmId && candidate.status === "active"
  );
  if (!seller) return null;
  const category = seller.primaryCategoryId
    ? categories.find((candidate) => candidate.id === seller.primaryCategoryId)
    : undefined;

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    priceType: product.priceType,
    priceAmount: product.priceAmount,
    currency: product.currency,
    availability: product.availability,
    featured: product.featured,
    imageUrl: product.imageUrl,
    publishedAt: product.publishedAt,
    umkmId: seller.id,
    umkmName: seller.name,
    umkmSlug: seller.slug,
    umkmSummary: seller.summary,
    umkmCoverImage: seller.coverImage,
    umkmLogoImage: seller.logoImage,
    categoryName: category?.name || null,
    categorySlug: category?.slug || null,
    variants: variants
      .filter((variant) => variant.productId === product.id)
      .sort((a, b) => a.sortOrder - b.sortOrder),
    contacts: contacts.filter(
      (contact) => contact.umkmId === seller.id && contact.isPublic
    ),
    location:
      locations.find(
        (location) => location.umkmId === seller.id && location.isPrimary
      ) || null,
    otherProducts: products
      .filter(
        (candidate) =>
          candidate.umkmId === seller.id &&
          candidate.status === "active" &&
          candidate.id !== product.id
      )
      .slice(0, 4)
      .map(
        ({ id, slug: otherSlug, name, priceType, priceAmount, imageUrl, availability }) => ({
          id,
          slug: otherSlug,
          name,
          priceType,
          priceAmount,
          imageUrl,
          availability,
        })
      ),
  };
}
