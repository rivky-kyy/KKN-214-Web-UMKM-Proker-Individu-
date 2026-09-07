"use server";

import { readRows, insertRow, updateRowById } from "@/db";
import { createEntityId } from "@/db/id";
import { hashPassword } from "@/lib/auth/password";
import { getSession, setSessionCookie } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";

export interface AdminStaffItem {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  role: "admin" | "superadmin" | "owner";
  status: "active" | "suspended" | "pending";
  createdAt: Date;
  lastLoginAt: Date | null;
}

/**
 * Mengecek apakah sudah ada minimal 1 akun admin atau superadmin di database.
 */
export async function checkHasAdminUser(): Promise<boolean> {
  try {
    const users = await readRows("users");
    const adminCount = users.filter(
      (u) => (u.role === "admin" || u.role === "superadmin") && u.status === "active"
    ).length;
    return adminCount > 0;
  } catch (error) {
    console.error("Error checking admin status:", error);
    return true; // default aman
  }
}

/**
 * Mengambil daftar seluruh staf perangkat desa (admin & superadmin).
 */
export async function getAdminStaffList(): Promise<AdminStaffItem[]> {
  try {
    const users = await readRows("users");
    return users
      .filter((u) => u.role === "admin" || u.role === "superadmin")
      .map((u) => ({
        id: u.id,
        fullName: u.fullName,
        email: u.email,
        phone: u.phone,
        role: u.role,
        status: u.status,
        createdAt: u.createdAt,
        lastLoginAt: u.lastLoginAt,
      }))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    console.error("Error fetching staff list:", error);
    return [];
  }
}

/**
 * Inisialisasi Akun Superadmin Pertama (Hanya bisa dipanggil jika belum ada admin sama sekali).
 */
export async function createInitialSuperadminAction(formData: FormData): Promise<{
  success?: boolean;
  error?: string;
}> {
  try {
    const hasAdmin = await checkHasAdminUser();
    if (hasAdmin) {
      return {
        error: "Inisialisasi ditolak: Akun Admin Desa sudah terdaftar sebelumnya.",
      };
    }

    const fullName = formData.get("fullName")?.toString().trim();
    const email = formData.get("email")?.toString().trim().toLowerCase();
    const phone = formData.get("phone")?.toString().trim();
    const password = formData.get("password")?.toString();

    if (!fullName || !email || !password) {
      return { error: "Nama lengkap, email, dan kata sandi wajib diisi." };
    }

    if (password.length < 8) {
      return { error: "Kata sandi minimal 8 karakter demi keamanan kantor desa." };
    }

    const passwordHash = hashPassword(password);
    const newAdminId = createEntityId("usr");

    const createdUser = await insertRow("users", {
      id: newAdminId,
      fullName,
      email,
      phone: phone || null,
      passwordHash,
      role: "superadmin",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Catat log audit inisialisasi sistem
    await insertRow("auditLogs", {
      id: createEntityId("aud"),
      actorUserId: createdUser.id,
      actorRole: "superadmin",
      action: "INITIALIZE_FIRST_ADMIN",
      entityType: "system",
      entityId: createdUser.id,
      reason: `Inisialisasi akun Superadmin Desa pertama (${fullName})`,
      afterJson: JSON.stringify({
        fullName,
        email,
        timestamp: new Date().toISOString(),
      }),
      createdAt: new Date(),
    });

    // Set cookie session agar langsung login
    await setSessionCookie({
      userId: createdUser.id,
      fullName: createdUser.fullName,
      email: createdUser.email,
      role: createdUser.role,
    });

    revalidatePath("/dashboard/admin");
    revalidatePath("/masuk");

    return { success: true };
  } catch (error: any) {
    console.error("Error creating initial superadmin:", error);
    return {
      error: error.message || "Gagal membuat akun admin pertama. Silakan coba lagi.",
    };
  }
}

/**
 * Menambah Petugas Admin Baru dari dalam Dashboard Admin Desa.
 */
export async function createStaffAdminAction(formData: FormData): Promise<{
  success?: boolean;
  error?: string;
}> {
  try {
    const session = await getSession();
    if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
      return { error: "Akses ditolak: Anda harus login sebagai Admin Desa." };
    }

    const fullName = formData.get("fullName")?.toString().trim();
    const email = formData.get("email")?.toString().trim().toLowerCase();
    const phone = formData.get("phone")?.toString().trim();
    const password = formData.get("password")?.toString();

    if (!fullName || !email || !password) {
      return { error: "Nama lengkap, email, dan kata sandi wajib diisi." };
    }

    if (password.length < 8) {
      return { error: "Kata sandi minimal 8 karakter." };
    }

    // Cek duplikasi email (case-insensitive)
    const users = await readRows("users");
    const existing = users.find((u) => u.email?.toLowerCase() === email);
    if (existing) {
      return { error: `Email ${email} sudah terdaftar di sistem.` };
    }

    const passwordHash = hashPassword(password);
    const newStaffId = createEntityId("usr");

    const createdStaff = await insertRow("users", {
      id: newStaffId,
      fullName,
      email,
      phone: phone || null,
      passwordHash,
      role: "admin",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Log audit
    await insertRow("auditLogs", {
      id: createEntityId("aud"),
      actorUserId: session.userId,
      actorRole: session.role,
      action: "CREATE_STAFF_ADMIN",
      entityType: "user",
      entityId: createdStaff.id,
      reason: `Admin ${session.fullName} menambahkan staf admin baru ${fullName} (${email})`,
      afterJson: JSON.stringify({
        staffName: fullName,
        staffEmail: email,
        createdBy: session.fullName,
      }),
      createdAt: new Date(),
    });

    revalidatePath("/dashboard/admin");
    return { success: true };
  } catch (error: any) {
    console.error("Error creating staff admin:", error);
    return { error: error.message || "Gagal menambahkan petugas admin baru." };
  }
}

/**
 * Mengubah Status Petugas (Aktif / Nonaktif / Suspend).
 */
export async function toggleStaffStatusAction(
  userId: string,
  newStatus: "active" | "suspended"
): Promise<{ success?: boolean; error?: string }> {
  try {
    const session = await getSession();
    if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
      return { error: "Akses ditolak." };
    }

    if (session.userId === userId && newStatus === "suspended") {
      return { error: "Anda tidak dapat menonaktifkan akun Anda sendiri." };
    }

    await updateRowById("users", userId, {
      status: newStatus,
      updatedAt: new Date(),
    });

    // Log audit
    await insertRow("auditLogs", {
      id: createEntityId("aud"),
      actorUserId: session.userId,
      actorRole: session.role,
      action: newStatus === "suspended" ? "SUSPEND_STAFF" : "ACTIVATE_STAFF",
      entityType: "user",
      entityId: userId,
      reason: `Admin ${session.fullName} mengubah status staf ${userId} menjadi ${newStatus}`,
      afterJson: JSON.stringify({
        newStatus,
        performedBy: session.fullName,
      }),
      createdAt: new Date(),
    });

    revalidatePath("/dashboard/admin");
    return { success: true };
  } catch (error: any) {
    console.error("Error toggling staff status:", error);
    return { error: error.message || "Gagal mengubah status petugas." };
  }
}

/**
 * Mengubah / Reset Kata Sandi Petugas Staf Desa.
 */
export async function resetStaffPasswordAction(
  userId: string,
  newPassword: string
): Promise<{ success?: boolean; error?: string }> {
  try {
    const session = await getSession();
    if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
      return { error: "Akses ditolak." };
    }

    if (!newPassword || newPassword.length < 8) {
      return { error: "Kata sandi baru minimal 8 karakter." };
    }

    const passwordHash = hashPassword(newPassword);

    await updateRowById("users", userId, {
      passwordHash,
      updatedAt: new Date(),
    });

    // Log audit
    await insertRow("auditLogs", {
      id: createEntityId("aud"),
      actorUserId: session.userId,
      actorRole: session.role,
      action: "RESET_STAFF_PASSWORD",
      entityType: "user",
      entityId: userId,
      reason: `Admin ${session.fullName} mereset kata sandi staf ${userId}`,
      createdAt: new Date(),
    });

    revalidatePath("/dashboard/admin");
    return { success: true };
  } catch (error: any) {
    console.error("Error resetting staff password:", error);
    return { error: error.message || "Gagal mereset kata sandi petugas." };
  }
}
