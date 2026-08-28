"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, User, Mail, Phone, KeyRound, Eye, EyeOff, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { createInitialSuperadminAction } from "@/domain/admin-management/actions";

export function FirstAdminSetupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const res = await createInitialSuperadminAction(formData);

    if (res?.error) {
      setErrorMsg(res.error);
      setIsSubmitting(false);
    } else {
      // Sukses: diarahkan ke dashboard admin
      router.push("/dashboard/admin");
      router.refresh();
    }
  };

  return (
    <div className="w-full max-w-lg bg-white rounded-3xl border border-line shadow-xl p-6 sm:p-8 space-y-6">
      {/* Header Sambutan Inisialisasi */}
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-teal-light text-teal-official flex items-center justify-center mx-auto shadow-xs">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-light text-gold-dark text-xs font-bold border border-gold-official/30">
          <Sparkles className="w-3.5 h-3.5 text-gold-official" />
          <span>Inisialisasi Portal Kalurahan Temon Wetan</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink">
          Buat Akun Admin Desa Pertama
        </h1>
        <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-md mx-auto">
          Sistem mendeteksi database masih baru. Daftarkan akun pengelola utama (*Superadmin*) untuk mengelola etalase UMKM desa.
        </p>
      </div>

      {/* Alert Error jika ada */}
      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Info Keamanan */}
      <div className="p-3.5 bg-teal-light/60 border border-teal-official/20 rounded-2xl text-xs text-ink space-y-1">
        <p className="font-bold text-teal-dark flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-teal-official" />
          <span>Keamanan Terjamin Otomatis</span>
        </p>
        <p className="text-muted leading-relaxed">
          Setelah akun pertama ini dibuat, layar pendaftaran admin ini akan <strong>otomatis terkunci selamanya</strong> demi keamanan sistem desa.
        </p>
      </div>

      {/* Form Inisialisasi */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            Nama Lengkap Perangkat / Petugas Desa *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="contoh: Bapak Sutrisno (Carik/Admin Desa)"
              className="w-full bg-surface border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            Alamat Email Resmi Desa *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="contoh: admin@temonwetan.desa.id"
              className="w-full bg-surface border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            Nomor WhatsApp / Telepon
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="contoh: 081234567890"
              className="w-full bg-surface border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="password"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            Kata Sandi Utama Desa (Minimal 8 Karakter) *
          </label>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              placeholder="Buat kata sandi aman..."
              className="w-full bg-surface border border-line rounded-xl pl-10 pr-11 py-2.5 text-sm text-ink focus:bg-white focus:border-teal-official focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-teal-official transition-colors focus:outline-none"
              title={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-teal-official hover:bg-teal-dark text-white font-bold rounded-xl text-sm shadow-md transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Menyimpan & Menyiapkan Sistem...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" />
              <span>Inisialisasi & Buat Akun Desa</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
