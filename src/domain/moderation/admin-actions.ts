"use server";

import {
  findRowById,
  insertRow,
  insertRows,
  readRows,
  updateRowById,
} from "@/db";
import { createEntityId } from "@/db/id";
import { getSession } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";
import { createSlug, normalizeString } from "@/lib/utils/format";
import type { SubmitRegistrationData } from "@/domain/submissions/actions";

function timestamp(value: Date | null): number {
  return value?.getTime() || 0;
}

/** Ambil ringkasan dan antrean verifikasi untuk Dashboard Admin. */
export async function getAdminDashboardData() {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return null;
  }

  const [submissions, users, umkmRows, categories, auditLogs] = await Promise.all([
    readRows("submissions"),
    readRows("users"),
    readRows("umkm"),
    readRows("categories"),
    readRows("auditLogs"),
  ]);
  const usersById = new Map(users.map((user) => [user.id, user]));
  const categoriesById = new Map(categories.map((category) => [category.id, category]));

  return {
    admin: session,
    submissions: submissions
      .sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      .map((submission) => {
        const submitter = usersById.get(submission.submittedBy);
        return {
          ...submission,
          submitterName: submitter?.fullName || null,
          submitterEmail: submitter?.email || null,
          submitterPhone: submitter?.phone || null,
        };
      }),
    umkmList: umkmRows
      .sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      .map((item) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        status: item.status,
        verificationStatus: item.verificationStatus,
        featured: item.featured,
        categoryName: item.primaryCategoryId
          ? categoriesById.get(item.primaryCategoryId)?.name || null
          : null,
        publishedAt: item.publishedAt,
      })),
    auditLogs: auditLogs
      .sort((a, b) => timestamp(b.createdAt) - timestamp(a.createdAt))
      .slice(0, 15)
      .map((log) => ({
        id: log.id,
        actorUserId: log.actorUserId,
        actorRole: log.actorRole,
        action: log.action,
        entityType: log.entityType,
        entityId: log.entityId,
        reason: log.reason,
        createdAt: log.createdAt,
        actorName: log.actorUserId
          ? usersById.get(log.actorUserId)?.fullName || null
          : null,
      })),
  };
}

/** Setujui pengajuan UMKM dan publikasikan ke katalog. */
export async function approveSubmissionAction(submissionId: string) {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return { error: "Akses ditolak." };
  }

  const submission = await findRowById("submissions", submissionId);
  if (!submission) return { error: "Pengajuan tidak ditemukan." };
  if (submission.status === "approved") {
    return { error: "Pengajuan ini sudah pernah disetujui." };
  }

  const payload = JSON.parse(
    submission.payloadSnapshot
  ) as SubmitRegistrationData;
  const now = new Date();
  const umkmId = createEntityId("umkm");
  const slug = `${createSlug(payload.umkm.name)}-${Date.now().toString().slice(-4)}`;
  const newUmkm = await insertRow("umkm", {
    id: umkmId,
    slug,
    name: payload.umkm.name,
    normalizedName: normalizeString(payload.umkm.name),
    primaryCategoryId: payload.umkm.categoryId,
    summary: payload.umkm.summary,
    description: payload.umkm.description,
    status: "active",
    verificationStatus: "verified",
    addressPublic: payload.location.addressPublic ?? true,
    phonePublic: payload.contact.phonePublic ?? true,
    publishedAt: now,
    lastVerifiedAt: now,
    coverImage:
      payload.umkm.coverImage ||
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
    logoImage: payload.umkm.logoImage || null,
  });

  await insertRow("umkmOwnerships", {
    id: createEntityId("own"),
    umkmId: newUmkm.id,
    userId: submission.submittedBy,
    ownershipRole: "owner",
    status: "active",
    verifiedBy: session.userId,
  });
  await insertRow("locations", {
    id: createEntityId("loc"),
    umkmId: newUmkm.id,
    label: "Lokasi Utama",
    addressLine: payload.location.addressLine,
    hamlet: payload.location.hamlet,
    village: "Desa Temon Wetan",
    district: "Kapanewon Temon",
    isPrimary: true,
  });
  await insertRow("contacts", {
    id: createEntityId("cnt"),
    umkmId: newUmkm.id,
    type: "whatsapp",
    value: payload.contact.whatsapp,
    isPublic: true,
    isVerified: true,
    isPrimary: true,
  });
  const opensAt = payload.opensAt || "08:00";
  const closesAt = payload.closesAt || "17:00";
  const operatingDays = payload.operatingDays || "mon-sat";

  const businessHoursRows = [1, 2, 3, 4, 5, 6, 0].map((day) => {
    let isClosed = false;
    if (operatingDays === "mon-sat" && day === 0) isClosed = true;
    if (operatingDays === "mon-fri" && (day === 0 || day === 6)) isClosed = true;

    return {
      id: `bh-${newUmkm.id}-${day}`,
      umkmId: newUmkm.id,
      dayOfWeek: day,
      opensAt: isClosed ? null : opensAt,
      closesAt: isClosed ? null : closesAt,
      isClosed,
    };
  });

  await insertRows("businessHours", businessHoursRows);

  if (payload.product && payload.product.name?.trim()) {
    const productName = payload.product.name.trim();
    await insertRow("products", {
      id: createEntityId("prd"),
      umkmId: newUmkm.id,
      slug: `${createSlug(productName)}-${Date.now().toString().slice(-4)}`,
      name: productName,
      description: payload.product.description || "-",
      priceType: "fixed",
      priceAmount: payload.product.priceAmount || 0,
      availability: "available",
      status: "active",
      imageUrl:
        payload.product.imageUrl ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
      publishedAt: now,
    });
  }

  await updateRowById("submissions", submissionId, {
    status: "approved",
    umkmId: newUmkm.id,
    updatedAt: new Date(),
  });
  await insertRow("reviewActions", {
    id: createEntityId("rev"),
    submissionId: submission.id,
    reviewerId: session.userId,
    action: "approve",
    note: "Pengajuan lengkap dan memenuhi standar verifikasi desa.",
    submissionVersion: submission.version,
  });
  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "APPROVE_SUBMISSION",
    entityType: "umkm",
    entityId: newUmkm.id,
    reason: `Menyetujui pendaftaran UMKM: ${newUmkm.name}`,
  });

  revalidatePath("/dashboard/admin");
  revalidatePath("/jelajahi");
  revalidatePath("/");
  return { success: true };
}

export async function requestRevisionAction(submissionId: string, note: string) {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return { error: "Akses ditolak." };
  }
  if (!note?.trim()) {
    return {
      error: "Catatan perbaikan wajib diisi agar pemilik tahu apa yang harus diperbaiki.",
    };
  }

  const submission = await findRowById("submissions", submissionId);
  if (!submission) return { error: "Pengajuan tidak ditemukan." };
  const cleanNote = note.trim();
  await updateRowById("submissions", submissionId, {
    status: "needs_revision",
    adminNote: cleanNote,
    updatedAt: new Date(),
  });
  await insertRow("reviewActions", {
    id: createEntityId("rev"),
    submissionId: submission.id,
    reviewerId: session.userId,
    action: "request_revision",
    note: cleanNote,
    submissionVersion: submission.version,
  });
  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "REQUEST_REVISION",
    entityType: "submission",
    entityId: submission.id,
    reason: `Meminta perbaikan pengajuan dengan catatan: ${cleanNote}`,
  });

  revalidatePath("/dashboard/admin");
  return { success: true };
}

export async function rejectSubmissionAction(submissionId: string, reason: string) {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return { error: "Akses ditolak." };
  }
  if (!reason?.trim()) return { error: "Alasan penolakan wajib diisi." };

  const submission = await findRowById("submissions", submissionId);
  if (!submission) return { error: "Pengajuan tidak ditemukan." };
  const cleanReason = reason.trim();
  await updateRowById("submissions", submissionId, {
    status: "rejected",
    adminNote: cleanReason,
    updatedAt: new Date(),
  });
  await insertRow("reviewActions", {
    id: createEntityId("rev"),
    submissionId: submission.id,
    reviewerId: session.userId,
    action: "reject",
    note: cleanReason,
    submissionVersion: submission.version,
  });
  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: "REJECT_SUBMISSION",
    entityType: "submission",
    entityId: submission.id,
    reason: `Menolak pengajuan: ${cleanReason}`,
  });

  revalidatePath("/dashboard/admin");
  return { success: true };
}

export async function toggleUmkmStatusAction(
  umkmId: string,
  targetStatus: "active" | "suspended"
) {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    return { error: "Akses ditolak." };
  }

  const item = await findRowById("umkm", umkmId);
  if (!item) return { error: "UMKM tidak ditemukan." };
  await updateRowById("umkm", umkmId, {
    status: targetStatus,
    updatedAt: new Date(),
  });
  await insertRow("auditLogs", {
    id: createEntityId("aud"),
    actorUserId: session.userId,
    actorRole: session.role,
    action: targetStatus === "suspended" ? "SUSPEND_UMKM" : "ACTIVATE_UMKM",
    entityType: "umkm",
    entityId: umkmId,
    reason: `Admin mengubah status UMKM ${item.name} menjadi ${targetStatus}`,
  });

  revalidatePath("/dashboard/admin");
  revalidatePath("/jelajahi");
  return { success: true };
}
