import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Etalase UMKM Desa Temon Wetan",
    default: "Etalase UMKM Desa Temon Wetan — Katalog Produk & Usaha Warga",
  },
  description:
    "Pusat direktori dan etalase digital UMKM Kalurahan Temon Wetan, Kulon Progo (Kaligondang, Gandri, Jogahan, Jatikontal, Kaliawen, Temon, Kaliwangan).",
  keywords: [
    "UMKM Temon Wetan",
    "Produk Lokal Temon Wetan",
    "Kulon Progo",
    "Kaligondang",
    "Gandri",
    "Jogahan",
    "Jatikontal",
    "Kaliawen",
    "Temon",
    "Kaliwangan",
    "Katalog Desa",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Etalase UMKM Desa Temon Wetan",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#174C36",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="bg-[#FBF7EE] text-[#1D2722] antialiased selection:bg-[#E6F1EA] selection:text-[#123B2A] flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
