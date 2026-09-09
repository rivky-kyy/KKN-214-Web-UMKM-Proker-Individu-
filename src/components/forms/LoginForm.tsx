"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { User, KeyRound, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { loginAction } from "@/lib/auth/actions";

function LoginSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-3.5 bg-teal-official hover:bg-teal-dark text-white font-bold rounded-xl text-sm shadow-sm transition-colors mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>Memeriksa Akun & Masuk...</span>
        </>
      ) : (
        <>
          <span>Masuk Sekarang</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </>
      )}
    </button>
  );
}

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={loginAction} className="space-y-4">
      <div className="space-y-1">
        <label
          htmlFor="identifier"
          className="block text-xs font-bold uppercase tracking-wider text-ink"
        >
          Email atau Nomor Telepon
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
          <KeyRound className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="••••••••"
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

      <LoginSubmitButton />
    </form>
  );
}

