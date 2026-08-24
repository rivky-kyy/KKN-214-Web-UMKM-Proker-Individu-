import { getSession } from "@/lib/auth/session";
import { getAdminDashboardData } from "@/domain/moderation/admin-actions";
import { AdminDashboardClient } from "@/components/dashboard/AdminDashboardClient";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Panel Moderasi Admin Desa — Etalase UMKM",
  description: "Verifikasi pengajuan pendaftaran usaha baru dan audit aktivitas desa.",
};

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    redirect("/masuk");
  }

  const data = await getAdminDashboardData();
  if (!data) {
    redirect("/masuk");
  }

  return (
    <AdminDashboardClient
      admin={data.admin}
      submissions={data.submissions}
      umkmList={data.umkmList}
      auditLogs={data.auditLogs}
    />
  );
}
