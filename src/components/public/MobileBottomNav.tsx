"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, PlusCircle, User } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  // Sembunyikan jika sedang di halaman formulir pendaftaran penuh atau dashboard untuk mencegah tabrakan UI
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const items = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/jelajahi", label: "Jelajahi", icon: Compass },
    { href: "/daftar", label: "Daftarkan", icon: PlusCircle },
    { href: "/masuk", label: "Akun", icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FBF7EE]/95 backdrop-blur-lg border-t border-[#DDE3DF] safe-area-pb"
      aria-label="Navigasi Bawah Mobile"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 touch-target transition-colors ${
                isActive ? "text-[#1C6244] font-bold" : "text-[#68746E] hover:text-[#1D2722]"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
              <span className="text-[11px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
