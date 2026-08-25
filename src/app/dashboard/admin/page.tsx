import { getSession } from "@/lib/auth/session";
import { getAdminDashboardData } from "@/domain/moderation/admin-actions";
import { getAdminStaffList } from "@/domain/admin-management/actions";
import { AdminDashboardClient } from "@/components/dashboard/AdminDashboardClient";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Panel Moderasi Admin Desa — Etalase UMKM Desa Temon Wetan",
  description: "Verifikasi pengajuan pendaftaran usaha baru, kelola staf petugas desa, dan audit aktivitas.",
};

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || (session.role !== "admin" && session.role !== "superadmin")) {
    redirect("/masuk");
  }

  const [data, staffList] = await Promise.all([
    getAdminDashboardData(),
    getAdminStaffList(),
  ]);

  if (!data) {
    redirect("/masuk");
  }

  return (
    <AdminDashboardClient
      admin={data.admin}
      submissions={data.submissions}
      umkmList={data.umkmList}
      auditLogs={data.auditLogs}
      staffList={staffList}
    />
  );
}
