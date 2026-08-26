import Link from "next/link";
import { Store, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-teal-deep text-white mt-auto border-t border-teal-dark pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Kolom 1: Profil Desa & Platform */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-teal-official flex items-center justify-center text-white">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Etalase UMKM Desa Temon Wetan
              </span>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              Direktori resmi marketplace produk dan usaha lokal Kalurahan Temon Wetan. Membantu
              mempromosikan karya warga dan menghubungkan calon pembeli langsung ke pelaku usaha tanpa perantara.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-dark/70 text-xs text-teal-light border border-teal-official/30">
              <ShieldCheck className="w-4 h-4 text-emerald-official" />
              <span>Seluruh profil usaha diverifikasi oleh Pemerintah Kalurahan Temon Wetan</span>
            </div>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Jelajahi
            </h3>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <Link href="/" className="hover:text-gold-official transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/jelajahi" className="hover:text-gold-official transition-colors">
                  Daftar Semua UMKM
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-gold-official transition-colors">
                  Tentang Program
                </Link>
              </li>
              <li>
                <Link href="/daftar" className="hover:text-gold-official transition-colors">
                  Daftarkan Usaha Baru
                </Link>
              </li>
              <li>
                <Link href="/masuk" className="hover:text-gold-official transition-colors">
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
            <p className="text-xs text-slate-200 leading-relaxed">
              Pemerintah Kalurahan Temon Wetan<br />
              Kapanewon Temon, Kabupaten Kulon Progo, D.I. Yogyakarta<br />
              Wilayah: Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan<br />
              Website: temonwetan-kulonprogo.desa.id<br />
              WhatsApp Resmi: +62 812-3456-7890
            </p>
          </div>
        </div>

        {/* Garis batas & Disclaimer */}
        <div className="mt-10 pt-6 border-t border-teal-dark/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            &copy; {new Date().getFullYear()} Pemerintah Kalurahan Temon Wetan. Seluruh Hak Cipta Dilindungi.
          </p>
          <p className="text-center md:text-right text-teal-light/80 italic">
            * Data dan foto usaha pada katalog ini diverifikasi bersama pengelola Kalurahan Temon Wetan.
          </p>
        </div>
      </div>
    </footer>
  );
}
