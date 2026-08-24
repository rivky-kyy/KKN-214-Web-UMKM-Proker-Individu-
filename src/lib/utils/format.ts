/**
 * Format angka ke format mata uang Rupiah
 * Contoh: 25000 -> "Rp 25.000"
 */
export function formatRupiah(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "Hubungi Penjual";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format tanggal dalam format bahasa Indonesia
 */
export function formatDateIndo(date: Date | number | null | undefined): string {
  if (!date) return "-";
  const d = typeof date === "number" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/**
 * Normalisasi string nama untuk pencarian dan deteksi duplikasi
 */
export function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, " ");
}

/**
 * Buat slug URL-friendly yang bersih
 */
export function createSlug(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Buat tautan deep link WhatsApp dengan pesan terformat otomatis
 * Sesuai 03-wireframes-and-page-specs.md
 */
export function buildWhatsAppLink(
  phoneNumber: string,
  umkmName: string,
  productName?: string
): string {
  // Bersihkan format nomor: ganti 08xx menjadi 628xx
  let cleaned = phoneNumber.replace(/\D/g, "");
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1);
  } else if (cleaned.startsWith("8")) {
    cleaned = "62" + cleaned;
  }

  let text = "";
  if (productName) {
    text = `Halo ${umkmName}, saya melihat produk "${productName}" di Website Etalase UMKM Desa. Apakah produk ini masih tersedia?`;
  } else {
    text = `Halo ${umkmName}, saya melihat etalase usaha Anda di Website Etalase UMKM Desa. Boleh tanya info produk dan layanan Anda?`;
  }

  return `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`;
}

/**
 * Format nomor telepon lokal (misal: 628123456789 -> 0812-3456-789)
 */
export function formatPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("62")) {
    cleaned = "0" + cleaned.slice(2);
  }
  if (cleaned.length >= 10) {
    return cleaned.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
  }
  return phone;
}
