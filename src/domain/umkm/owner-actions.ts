"use server";

import {
  insertRow,
  readRows,
  updateRowById,
  type ProductAvailability,
} from "@/db";
import { createEntityId } from "@/db/id";
import { getSession } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";
import { createSlug } from "@/lib/utils/format";

function timestamp(value: Date | null): number {
  return value?.getTime() || 0;
}

/** Ambil data UMKM dan pengajuan milik pengguna saat ini. */
export async function getOwnerDashboardData() {
  const session = await getSession();
  if (!session) return null;

  const [ownerships, umkmRows, products, submissions] = await Promise.all([
    readRows("umkmOwnerships"),
    readRows("umkm"),
    readRows("products"),
    readRows("submissions"),
  ]);
  const ownership = ownerships.find(
    (item) => item.userId === session.userId && item.status === "active"
  );
  const ownedUmkm = ownership
    ? umkmRows.find((item) => item.id === ownership.umkmId) || null
    : null;

  return {
    user: session,
    umkm: ownedUmkm,
    products: ownedUmkm
      ? products
          .filter(
            (product) =>
              product.umkmId === ownedUmkm.id && product.status === "active"
          )
          .sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      : [],
    submissions: submissions
      .filter((submission) => submission.submittedBy === session.userId)
      .sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      .slice(0, 5),
  };
}

/** Tambah produk baru dari dashboard pemilik. */
export async function addProductAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "Sesi telah berakhir. Silakan masuk kembali." };

  const umkmId = formData.get("umkmId")?.toString();
  const name = formData.get("name")?.toString().trim();
  const priceAmount =
    Number(formData.get("priceAmount")?.toString().replace(/\D/g, "")) || 0;
  const description = formData.get("description")?.toString().trim();
  const imageUrl = formData.get("imageUrl")?.toString().trim();
  const availability = (formData.get("availability")?.toString() ||
    "available") as ProductAvailability;

  if (!umkmId || !name || !description) {
    return { error: "Nama produk dan deskripsi wajib diisi." };
  }
  if (!["available", "unavailable", "preorder"].includes(availability)) {
    return { error: "Status ketersediaan produk tidak valid." };
  }

  const ownerships = await readRows("umkmOwnerships");
  const ownership = ownerships.find(
    (item) => item.umkmId === umkmId && item.userId === session.userId
  );
  if (!ownership && session.role !== "admin" && session.role !== "superadmin") {
    return { error: "Anda tidak memiliki izin mengelola UMKM ini." };
  }

  const productId = createEntityId("prd");
  const slug = `${createSlug(name)}-${Date.now().toString().slice(-4)}`;
  await insertRow("products", {
    id: productId,
    umkmId,
    slug,
    name,
    description,
    priceType: "fixed",
    priceAmount,
    availability,
    status: "active",
    imageUrl:
      imageUrl ||
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
    publishedAt: new Date(),
  });
  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "CREATE_PRODUCT",
    entityType: "product",
    entityId: productId,
    reason: `Penambahan produk baru: ${name}`,
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  return { success: true };
}

/** Ubah ketersediaan produk. */
export async function updateProductAvailabilityAction(
  productId: string,
  umkmId: string,
  availability: ProductAvailability
) {
  const session = await getSession();
  if (!session) return { error: "Tidak terautentikasi." };

  const ownerships = await readRows("umkmOwnerships");
  const ownership = ownerships.find(
    (item) => item.umkmId === umkmId && item.userId === session.userId
  );
  if (!ownership && session.role !== "admin" && session.role !== "superadmin") {
    return { error: "Akses ditolak." };
  }

  const updated = await updateRowById("products", productId, {
    availability,
    updatedAt: new Date(),
  });
  if (!updated) return { error: "Produk tidak ditemukan." };

  revalidatePath("/dashboard/pemilik");
  return { success: true };
}
