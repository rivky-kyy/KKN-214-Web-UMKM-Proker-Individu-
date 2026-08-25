"use client";

import { useState } from "react";
import { User, KeyRound, Eye, EyeOff } from "lucide-react";
import { loginAction } from "@/lib/auth/actions";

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

      <button
        type="submit"
        className="w-full py-3.5 bg-teal-official hover:bg-teal-dark text-white font-bold rounded-xl text-sm shadow-sm transition-colors mt-2"
      >
        Masuk Sekarang
      </button>
    </form>
  );
}
