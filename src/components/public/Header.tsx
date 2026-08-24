"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store, Compass, PlusCircle, User, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/jelajahi", label: "Jelajahi UMKM" },
    { href: "/#tentang", label: "Tentang Program" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7EE]/90 backdrop-blur-md border-b border-[#DDE3DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Nama Website */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-[#1C6244] rounded-xl p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-[#174C36] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <Store className="w-5 h-5 text-[#FBF7EE]" />
            </div>
            <div>
              <span className="block text-lg font-bold text-[#123B2A] tracking-tight leading-tight">
                Etalase UMKM Desa
              </span>
              <span className="block text-xs text-[#68746E] font-medium">
                Pusat Produk & Usaha Lokal
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors py-2 px-1 border-b-2 ${
                    isActive
                      ? "text-[#1C6244] border-[#1C6244]"
                      : "text-[#1D2722] hover:text-[#1C6244] border-transparent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/masuk"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D2722] hover:text-[#1C6244] px-4 py-2.5 rounded-xl hover:bg-[#E6F1EA] transition-colors"
            >
              <User className="w-4 h-4 text-[#1C6244]" />
              <span>Masuk</span>
            </Link>

            <Link
              href="/daftar"
              className="inline-flex items-center gap-2 bg-[#1C6244] hover:bg-[#174C36] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Daftarkan UMKM</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/daftar"
              className="inline-flex items-center gap-1.5 bg-[#1C6244] text-white text-xs font-semibold px-3 py-2 rounded-lg"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Daftar</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#1D2722] hover:bg-[#E6F1EA] focus:outline-none"
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu navigasi"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DDE3DF] bg-[#FBF7EE] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                  pathname === link.href
                    ? "bg-[#E6F1EA] text-[#123B2A]"
                    : "text-[#1D2722] hover:bg-[#F2EADB]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#DDE3DF] flex flex-col gap-2">
            <Link
              href="/masuk"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-[#1D2722] bg-[#F2EADB] rounded-xl"
            >
              <User className="w-4 h-4" />
              <span>Masuk Akun Pengelola / Pemilik</span>
            </Link>
            <Link
              href="/daftar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-white bg-[#1C6244] rounded-xl shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Daftarkan Usaha Anda Sekarang</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
