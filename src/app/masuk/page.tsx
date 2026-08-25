import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { loginAction, quickDemoLoginAction } from "@/lib/auth/actions";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Store, ShieldCheck, Lock, User, KeyRound, Sparkles } from "lucide-react";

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

  const resolvedParams = await searchParams;
  const errorMsg = resolvedParams.error;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-8">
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

          {/* Form Login Biasa */}
          <form action={loginAction} className="space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="identifier"
                className="block text-xs font-bold uppercase tracking-wider text-ink"
              >
                Email atau Nomor Telepon
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  required
                  placeholder="contoh: siti@umkm.id atau 08123456789"
                  className="w-full bg-surface border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="password"
                className="block text-xs font-bold uppercase tracking-wider text-ink"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-surface border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-teal-official hover:bg-teal-dark text-white font-bold rounded-xl text-sm shadow-sm transition-colors mt-2"
            >
              Masuk Sekarang
            </button>
          </form>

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
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
