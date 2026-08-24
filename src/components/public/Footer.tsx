import Link from "next/link";
import { Store, ShieldCheck, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#123B2A] text-[#FBF7EE] mt-auto border-t border-[#174C36] pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Kolom 1: Profil Desa & Platform */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#1C6244] flex items-center justify-center text-white">
                <Store className="w-5 h-5 text-[#FBF7EE]" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Etalase UMKM Desa
              </span>
            </div>
            <p className="text-[#DDE3DF] text-sm leading-relaxed max-w-md">
              Direktori resmi marketplace produk dan usaha lokal desa. Membantu
              mempromosikan karya warga dan menghubungkan calon pembeli langsung ke pelaku usaha tanpa perantara.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#174C36] text-xs text-[#E6F1EA]">
              <ShieldCheck className="w-4 h-4 text-[#E6F1EA]" />
              <span>Seluruh profil usaha diverifikasi oleh Admin Desa</span>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Jelajahi
            </h3>
            <ul className="space-y-2 text-sm text-[#DDE3DF]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/jelajahi" className="hover:text-white transition-colors">
                  Daftar Semua UMKM
                </Link>
              </li>
              <li>
                <Link href="/daftar" className="hover:text-white transition-colors">
                  Daftarkan Usaha Baru
                </Link>
              </li>
              <li>
                <Link href="/masuk" className="hover:text-white transition-colors">
                  Portal Masuk Pemilik & Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan & Informasi */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Kontak Pengelola
            </h3>
            <p className="text-xs text-[#DDE3DF] leading-relaxed">
              Pemerintah Kalurahan / Desa Temon Wetan<br />
              Kapanewon Temon, Kabupaten Kulon Progo, D.I. Yogyakarta<br />
              Wilayah: Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan<br />
              Email: info@temonwetan.desa.id<br />
              WhatsApp Resmi: +62 812-3456-7890
            </p>
          </div>
        </div>

        {/* Garis batas & Disclaimer Invariant 12 */}
        <div className="mt-10 pt-6 border-t border-[#174C36] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#DDE3DF]">
          <p>
            &copy; {new Date().getFullYear()} Pemerintah Desa Temon Wetan & Tim KKN. Seluruh Hak Cipta Dilindungi.
          </p>
          <p className="text-center md:text-right text-[#E6F1EA]/80 italic">
            * Data dan foto usaha pada katalog ini diverifikasi bersama pengelola Desa Temon Wetan.
          </p>
        </div>
      </div>
    </footer>
  );
}
