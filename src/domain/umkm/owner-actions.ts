"use server";

import {
  insertRow,
  insertRows,
  readRows,
  updateRowById,
  type ProductAvailability,
  type BusinessHourRow,
} from "@/db";
import { createEntityId } from "@/db/id";
import { getSession } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";
import { createSlug } from "@/lib/utils/format";

function timestamp(value: Date | null): number {
  return value?.getTime() || 0;
}

/** Ambil data UMKM, produk, jam operasional, dan pengajuan milik pengguna saat ini. */
export async function getOwnerDashboardData() {
  const session = await getSession();
  if (!session) return null;

  const [ownerships, umkmRows, products, submissions, businessHours] = await Promise.all([
    readRows("umkmOwnerships"),
    readRows("umkm"),
    readRows("products"),
    readRows("submissions"),
    readRows("businessHours"),
  ]);

  const ownership = ownerships.find(
    (item) => item.userId === session.userId && item.status === "active"
  );
  const ownedUmkm = ownership
    ? umkmRows.find((item) => item.id === ownership.umkmId) || null
    : null;

  const relevantBusinessHours = ownedUmkm
    ? businessHours.filter((bh) => bh.umkmId === ownedUmkm.id)
    : [];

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
    businessHours: relevantBusinessHours,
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
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "CREATE_PRODUCT",
    entityType: "product",
    entityId: productId,
    reason: `Penambahan produk baru: ${name}`,
    createdAt: new Date(),
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  return { success: true };
}

/** Edit detail produk yang sudah ada dari dashboard pemilik. */
export async function updateProductAction(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "Sesi telah berakhir. Silakan masuk kembali." };

  const productId = formData.get("productId")?.toString();
  const umkmId = formData.get("umkmId")?.toString();
  const name = formData.get("name")?.toString().trim();
  const priceAmount =
    Number(formData.get("priceAmount")?.toString().replace(/\D/g, "")) || 0;
  const description = formData.get("description")?.toString().trim();
  const imageUrl = formData.get("imageUrl")?.toString().trim();
  const availability = (formData.get("availability")?.toString() ||
    "available") as ProductAvailability;

  if (!productId || !umkmId || !name || !description) {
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
    return { error: "Akses ditolak." };
  }

  const patch: Partial<any> = {
    name,
    description,
    priceAmount,
    availability,
    updatedAt: new Date(),
  };

  if (imageUrl) {
    patch.imageUrl = imageUrl;
  }

  await updateRowById("products", productId, patch);

  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "UPDATE_PRODUCT",
    entityType: "product",
    entityId: productId,
    reason: `Memperbarui rincian produk: ${name} (${priceAmount})`,
    createdAt: new Date(),
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  return { success: true };
}

/** Hapus / Arsipkan produk dari etalase. */
export async function deleteProductAction(productId: string, umkmId: string) {
  const session = await getSession();
  if (!session) return { error: "Sesi telah berakhir." };

  const ownerships = await readRows("umkmOwnerships");
  const ownership = ownerships.find(
    (item) => item.umkmId === umkmId && item.userId === session.userId
  );
  if (!ownership && session.role !== "admin" && session.role !== "superadmin") {
    return { error: "Akses ditolak." };
  }

  await updateRowById("products", productId, {
    status: "archived",
    updatedAt: new Date(),
    deletedAt: new Date(),
  });

  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "ARCHIVE_PRODUCT",
    entityType: "product",
    entityId: productId,
    reason: "Menghapus/mengarsipkan produk dari etalase",
    createdAt: new Date(),
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  return { success: true };
}

/** Ubah ketersediaan produk (Quick Toggle). */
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

export interface DayScheduleInput {
  dayOfWeek: number;
  opensAt: string | null;
  closesAt: string | null;
  isClosed: boolean;
}

/** Perbarui jadwal jam operasional UMKM dari dashboard pemilik. */
export async function updateBusinessHoursAction(
  umkmId: string,
  schedules: DayScheduleInput[]
) {
  const session = await getSession();
  if (!session) return { error: "Sesi telah berakhir." };

  const ownerships = await readRows("umkmOwnerships");
  const ownership = ownerships.find(
    (item) => item.umkmId === umkmId && item.userId === session.userId
  );
  if (!ownership && session.role !== "admin" && session.role !== "superadmin") {
    return { error: "Akses ditolak." };
  }

  const existingHours = await readRows("businessHours");
  const umkmHours = existingHours.filter((bh) => bh.umkmId === umkmId);

  for (const sch of schedules) {
    const existing = umkmHours.find((h) => h.dayOfWeek === sch.dayOfWeek);
    if (existing) {
      await updateRowById("businessHours", existing.id, {
        opensAt: sch.isClosed ? null : sch.opensAt,
        closesAt: sch.isClosed ? null : sch.closesAt,
        isClosed: sch.isClosed,
        updatedAt: new Date(),
      });
    } else {
      await insertRow("businessHours", {
        id: `bh-${umkmId}-${sch.dayOfWeek}`,
        umkmId,
        dayOfWeek: sch.dayOfWeek,
        opensAt: sch.isClosed ? null : sch.opensAt,
        closesAt: sch.isClosed ? null : sch.closesAt,
        isClosed: sch.isClosed,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  }

  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "UPDATE_BUSINESS_HOURS",
    entityType: "umkm",
    entityId: umkmId,
    reason: "Memperbarui jadwal jam operasional usaha",
    createdAt: new Date(),
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  return { success: true };
}

/** Perbarui profil usaha UMKM (Foto Sampul, Logo, Ringkasan, dan Deskripsi) dari dashboard pemilik. */
export async function updateUmkmProfileAction(formData: FormData): Promise<{
  success?: boolean;
  error?: string;
}> {
  const session = await getSession();
  if (!session) return { error: "Sesi telah berakhir. Silakan masuk kembali." };

  const umkmId = formData.get("umkmId")?.toString();
  const summary = formData.get("summary")?.toString().trim();
  const description = formData.get("description")?.toString().trim();
  const coverImage = formData.get("coverImage")?.toString().trim();
  const logoImage = formData.get("logoImage")?.toString().trim();
  const name = formData.get("name")?.toString().trim();

  if (!umkmId) {
    return { error: "ID UMKM tidak valid." };
  }

  const ownerships = await readRows("umkmOwnerships");
  const ownership = ownerships.find(
    (item) => item.umkmId === umkmId && item.userId === session.userId
  );
  if (!ownership && session.role !== "admin" && session.role !== "superadmin") {
    return { error: "Anda tidak memiliki izin mengelola UMKM ini." };
  }

  const patch: Partial<any> = {
    updatedAt: new Date(),
  };

  if (name) patch.name = name;
  if (summary) patch.summary = summary;
  if (description) patch.description = description;
  if (coverImage) patch.coverImage = coverImage;
  if (logoImage !== undefined) patch.logoImage = logoImage || null;

  const updatedUmkm = await updateRowById("umkm", umkmId, patch);
  if (!updatedUmkm) {
    return { error: "Data UMKM tidak ditemukan." };
  }

  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "UPDATE_UMKM_PROFILE",
    entityType: "umkm",
    entityId: umkmId,
    reason: "Memperbarui foto sampul dan profil toko UMKM",
    createdAt: new Date(),
  });

  revalidatePath("/dashboard/pemilik");
  revalidatePath("/jelajahi");
  revalidatePath("/");
  if (updatedUmkm.slug) {
    revalidatePath(`/umkm/${updatedUmkm.slug}`);
  }

  return { success: true };
}

