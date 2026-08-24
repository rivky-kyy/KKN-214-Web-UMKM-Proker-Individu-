import { readRows } from "@/db";

export async function getActiveCategories() {
  const categories = await readRows("categories");
  return categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(({ id, name, slug, description, icon, sortOrder }) => ({
      id,
      name,
      slug,
      description,
      icon,
      sortOrder,
    }));
}
