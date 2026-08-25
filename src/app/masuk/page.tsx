import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { quickDemoLoginAction } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/session";
import { LoginForm } from "@/components/forms/LoginForm";
import { FirstAdminSetupForm } from "@/components/forms/FirstAdminSetupForm";
import { checkHasAdminUser } from "@/domain/admin-management/actions";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Store, ShieldCheck, Lock, Sparkles } from "lucide-react";

export const metadata = {
  title: "Masuk ke Akun — Etalase UMKM Desa Temon Wetan",
  description: "Portal masuk untuk pemilik UMKM dan pengelola admin Kalurahan Temon Wetan.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) {
    if (session.role === "admin" || session.role === "superadmin") {
      redirect("/dashboard/admin");
    } else {
      redirect("/dashboard/pemilik");
    }
  }

  const [hasAdmin, resolvedParams] = await Promise.all([
    checkHasAdminUser(),
    searchParams,
  ]);

  const errorMsg = resolvedParams.error;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-8">
        {!hasAdmin ? (
          /* Layar Inisialisasi: Jika belum ada admin sama sekali di database */
          <FirstAdminSetupForm />
        ) : (
          /* Layar Login Standar */
          <div className="w-full max-w-md bg-white rounded-3xl border border-line shadow-md p-6 sm:p-8 space-y-6">
            {/* Header Card */}
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-official flex items-center justify-center mx-auto shadow-xs">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-extrabold text-ink">
                Masuk ke Portal UMKM
              </h1>
              <p className="text-xs sm:text-sm text-muted">
                Kelola profil usaha, produk, dan verifikasi etalase Desa Temon Wetan.
              </p>
            </div>

            {/* Alert Error jika ada */}
            {errorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
                {errorMsg}
              </div>
            )}

            {/* Form Login */}
            <LoginForm />

            {/* Quick Demo Logins Box (Memudahkan Uji Coba) */}
            <div className="pt-4 border-t border-line space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
                <Sparkles className="w-3.5 h-3.5 text-gold-official" />
                <span>Akses Cepat Mode Uji Coba Demo:</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <form action={quickDemoLoginAction.bind(null, "owner")}>
                  <button
                    type="submit"
                    className="w-full py-2 px-3 rounded-xl bg-teal-light hover:bg-teal-official hover:text-white text-teal-dark text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>Pemilik UMKM</span>
                  </button>
                </form>

                <form action={quickDemoLoginAction.bind(null, "admin")}>
                  <button
                    type="submit"
                    className="w-full py-2 px-3 rounded-xl bg-surface-muted hover:bg-teal-official hover:text-white text-ink text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin Desa</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Belum punya usaha? */}
            <div className="text-center text-xs text-muted">
              Belum mendaftarkan UMKM Anda?{" "}
              <Link href="/daftar" className="font-bold text-teal-official hover:underline">
                Daftarkan Usaha Sekarang
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
