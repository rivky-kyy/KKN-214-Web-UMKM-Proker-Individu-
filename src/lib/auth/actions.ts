"use server";

import { readRows, updateRowById } from "@/db";
import { verifyPassword } from "./password";
import { setSessionCookie, clearSessionCookie } from "./session";
import { redirect } from "next/navigation";

/** Server Action Login. */
export async function loginAction(formData: FormData): Promise<void> {
  const rawIdentifier = formData.get("identifier")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!rawIdentifier || !password) {
    redirect(
      "/masuk?error=" +
        encodeURIComponent("Email/nomor telepon dan kata sandi wajib diisi.")
    );
  }

  const normalizedEmail = rawIdentifier.toLowerCase();
  const users = await readRows("users");
  const user = users.find(
    (candidate) =>
      (candidate.email && candidate.email.toLowerCase() === normalizedEmail) ||
      candidate.phone === rawIdentifier
  );

  if (!user || !user.passwordHash) {
    redirect(
      "/masuk?error=" +
        encodeURIComponent("Akun atau kata sandi yang Anda masukkan tidak sesuai.")
    );
  }
  if (user.status === "suspended") {
    redirect(
      "/masuk?error=" +
        encodeURIComponent("Akun Anda sedang ditangguhkan. Silakan hubungi admin desa.")
    );
  }
  if (!verifyPassword(password, user.passwordHash)) {
    redirect(
      "/masuk?error=" +
        encodeURIComponent("Akun atau kata sandi yang Anda masukkan tidak sesuai.")
    );
  }

  await updateRowById("users", user.id, {
    lastLoginAt: new Date(),
    updatedAt: new Date(),
  });
  await setSessionCookie({
    userId: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  });

  redirect(
    user.role === "admin" || user.role === "superadmin"
      ? "/dashboard/admin"
      : "/dashboard/pemilik"
  );
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect("/masuk");
}
