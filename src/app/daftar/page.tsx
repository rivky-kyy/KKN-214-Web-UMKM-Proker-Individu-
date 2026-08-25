import { Header } from "@/components/public/Header";
import { Footer } from "@/components/public/Footer";
import { MobileBottomNav } from "@/components/public/MobileBottomNav";
import { RegistrationWizard } from "@/components/forms/RegistrationWizard";
import { getActiveCategories } from "@/domain/categories/queries";
import { getActiveHamlets } from "@/domain/umkm/queries";
import { PlusCircle } from "lucide-react";

export const metadata = {
  title: "Daftarkan Usaha UMKM Anda — Etalase UMKM Desa Temon Wetan",
  description:
    "Formulir pendaftaran digital bagi pelaku usaha desa. Gratis, mudah, dan langsung diverifikasi oleh tim admin pengelola Kalurahan Temon Wetan.",
};

export default async function DaftarPage() {
  const [categories, hamlets] = await Promise.all([
    getActiveCategories(),
    getActiveHamlets(),
  ]);

  const hamletOptions =
    hamlets.length > 0
      ? hamlets
      : [
          "Kaligondang",
          "Gandri",
          "Jogahan",
          "Jatikontal",
          "Kaliawen",
          "Temon",
          "Kaliwangan",
        ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-light text-teal-dark text-xs font-bold border border-teal-official/20">
            <PlusCircle className="w-3.5 h-3.5 text-teal-official" />
            <span>Pendaftaran Etalase Digital Desa Temon Wetan</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-ink">
            Daftarkan UMKM Anda Sekarang
          </h1>
          <p className="text-xs sm:text-sm text-muted">
            Lengkapi 5 tahap formulir sederhana berikut untuk mempromosikan produk lokal Anda ke masyarakat luas.
          </p>
        </div>

        {/* Form Wizard Component */}
        <RegistrationWizard categories={categories} hamlets={hamletOptions} />
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
