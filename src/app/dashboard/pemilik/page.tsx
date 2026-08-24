import { getSession } from "@/lib/auth/session";
import { getOwnerDashboardData } from "@/domain/umkm/owner-actions";
import { OwnerDashboardClient } from "@/components/dashboard/OwnerDashboardClient";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Dashboard Pemilik UMKM — Etalase Desa",
  description: "Kelola profil etalase usaha dan ketersediaan produk Anda.",
};

export default async function OwnerDashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/masuk");
  }

  const data = await getOwnerDashboardData();
  if (!data) {
    redirect("/masuk");
  }

  return (
    <OwnerDashboardClient
      user={data.user}
      umkm={data.umkm}
      products={data.products}
      submissions={data.submissions}
    />
  );
}
