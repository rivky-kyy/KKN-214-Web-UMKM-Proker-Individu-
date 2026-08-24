import { readRows } from "@/db";
import { normalizeString } from "@/lib/utils/format";

export interface GetUmkmFilterParams {
  search?: string;
  category?: string;
  hamlet?: string;
  limit?: number;
  offset?: number;
}

function timestamp(value: Date | null): number {
  return value?.getTime() || 0;
}

/** Ambil daftar UMKM publik dengan bentuk respons yang sama seperti sebelumnya. */
export async function getPublicUmkmList(params: GetUmkmFilterParams = {}) {
  const { search, category, hamlet, limit = 20, offset = 0 } = params;
  const [umkmRows, categories, locations, products] = await Promise.all([
    readRows("umkm"),
    readRows("categories"),
    readRows("locations"),
    readRows("products"),
  ]);

  const categoriesById = new Map(categories.map((item) => [item.id, item]));
  const primaryLocationsByUmkm = new Map(
    locations.filter((item) => item.isPrimary).map((item) => [item.umkmId, item])
  );
  const normalizedSearch = search?.trim() ? normalizeString(search.trim()) : "";

  return umkmRows
    .filter((item) => item.status === "active")
    .filter((item) => {
      const itemCategory = item.primaryCategoryId
        ? categoriesById.get(item.primaryCategoryId)
        : undefined;
      const location = primaryLocationsByUmkm.get(item.id);
      if (category && itemCategory?.slug !== category) return false;
      if (hamlet && location?.hamlet !== hamlet) return false;
      if (
        normalizedSearch &&
        ![item.normalizedName, item.name, item.summary].some((value) =>
          normalizeString(value).includes(normalizedSearch)
        )
      ) {
        return false;
      }
      return true;
    })
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        timestamp(b.publishedAt) - timestamp(a.publishedAt)
    )
    .slice(offset, offset + limit)
    .map((item) => {
      const itemCategory = item.primaryCategoryId
        ? categoriesById.get(item.primaryCategoryId)
        : undefined;
      const location = primaryLocationsByUmkm.get(item.id);
      return {
        id: item.id,
        slug: item.slug,
        name: item.name,
        summary: item.summary,
        status: item.status,
        verificationStatus: item.verificationStatus,
        featured: item.featured,
        coverImage: item.coverImage,
        logoImage: item.logoImage,
        publishedAt: item.publishedAt,
        categoryName: itemCategory?.name || null,
        categorySlug: itemCategory?.slug || null,
        locationHamlet: location?.hamlet || null,
        locationVillage: location?.village || null,
        addressPublic: item.addressPublic,
        phonePublic: item.phonePublic,
        totalProducts: products.filter(
          (product) => product.umkmId === item.id && product.status === "active"
        ).length,
      };
    });
}

/** Ambil daftar dusun yang memiliki UMKM aktif. */
export async function getActiveHamlets() {
  const [locations, umkmRows] = await Promise.all([
    readRows("locations"),
    readRows("umkm"),
  ]);
  const activeIds = new Set(
    umkmRows.filter((item) => item.status === "active").map((item) => item.id)
  );
  return Array.from(
    new Set(
      locations
        .filter((location) => activeIds.has(location.umkmId) && location.hamlet)
        .map((location) => location.hamlet as string)
    )
  );
}

/** Ambil detail lengkap satu UMKM publik berdasarkan slug. */
export async function getPublicUmkmBySlug(slug: string) {
  const [umkmRows, categories, locations, contacts, businessHours, products] =
    await Promise.all([
      readRows("umkm"),
      readRows("categories"),
      readRows("locations"),
      readRows("contacts"),
      readRows("businessHours"),
      readRows("products"),
    ]);

  const item = umkmRows.find(
    (candidate) => candidate.slug === slug && candidate.status === "active"
  );
  if (!item) return null;
  const category = item.primaryCategoryId
    ? categories.find((candidate) => candidate.id === item.primaryCategoryId)
    : undefined;

  return {
    id: item.id,
    slug: item.slug,
    name: item.name,
    summary: item.summary,
    description: item.description,
    status: item.status,
    verificationStatus: item.verificationStatus,
    featured: item.featured,
    coverImage: item.coverImage,
    logoImage: item.logoImage,
    publishedAt: item.publishedAt,
    updatedAt: item.updatedAt,
    addressPublic: item.addressPublic,
    phonePublic: item.phonePublic,
    categoryName: category?.name || null,
    categorySlug: category?.slug || null,
    location:
      locations.find(
        (location) => location.umkmId === item.id && location.isPrimary
      ) || null,
    contacts: contacts.filter(
      (contact) => contact.umkmId === item.id && contact.isPublic
    ),
    businessHours: businessHours
      .filter((hours) => hours.umkmId === item.id)
      .sort((a, b) => a.dayOfWeek - b.dayOfWeek),
    products: products
      .filter(
        (product) => product.umkmId === item.id && product.status === "active"
      )
      .sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          timestamp(b.createdAt) - timestamp(a.createdAt)
      )
      .map(
        ({
          id,
          slug: productSlug,
          name,
          description,
          priceType,
          priceAmount,
          currency,
          availability,
          featured,
          imageUrl,
        }) => ({
          id,
          slug: productSlug,
          name,
          description,
          priceType,
          priceAmount,
          currency,
          availability,
          featured,
          imageUrl,
        })
      ),
  };
}
