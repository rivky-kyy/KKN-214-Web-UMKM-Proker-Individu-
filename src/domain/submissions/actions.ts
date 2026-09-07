"use server";

import { insertRow } from "@/db";
import { createEntityId } from "@/db/id";
import { hashPassword } from "@/lib/auth/password";
import { setSessionCookie } from "@/lib/auth/session";

export interface SubmitRegistrationData {
  owner: {
    fullName: string;
    phone: string;
    email: string;
    password?: string;
  };
  umkm: {
    name: string;
    categoryId: string;
    summary: string;
    description: string;
    coverImage?: string;
    logoImage?: string;
  };
  location: {
    hamlet: string;
    addressLine: string;
    addressPublic: boolean;
  };
  contact: {
    whatsapp: string;
    phonePublic: boolean;
  };
  product: {
    name: string;
    priceAmount: number;
    description: string;
    imageUrl?: string;
  };
  opensAt?: string;
  closesAt?: string;
  operatingDays?: string;
}

export async function submitRegistrationAction(payload: SubmitRegistrationData) {
  try {
    const userId = createEntityId("usr");
    const passwordHash = hashPassword(payload.owner.password || "owner123");
    const newUser = await insertRow("users", {
      id: userId,
      fullName: payload.owner.fullName.trim(),
      email: payload.owner.email?.trim().toLowerCase(),
      phone: payload.owner.phone?.trim(),
      passwordHash,
      role: "owner",
      status: "active",
    });

    const submissionId = createEntityId("sub");
    const newSubmission = await insertRow("submissions", {
      id: submissionId,
      submittedBy: newUser.id,
      type: "create",
      payloadSnapshot: JSON.stringify(payload),
      status: "pending",
      version: 1,
      submittedAt: new Date(),
    });

    await insertRow("auditLogs", {
      id: createEntityId("aud"),
      actorUserId: newUser.id,
      actorRole: "owner",
      action: "SUBMIT_REGISTRATION",
      entityType: "submission",
      entityId: newSubmission.id,
      reason: `Pengajuan pendaftaran UMKM baru: ${payload.umkm.name}`,
    });
    await setSessionCookie({
      userId: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: "owner",
    });

    return {
      success: true,
      submissionId: newSubmission.id,
      umkmName: payload.umkm.name,
    };
  } catch (error: unknown) {
    console.error("Gagal submit pendaftaran:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan sistem saat mengirim pengajuan.",
    };
  }
}
