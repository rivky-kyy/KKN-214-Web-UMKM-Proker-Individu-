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
 * Format angka atau string angka dengan pemisah ribuan titik (.)
 * Contoh: 10000 -> "10.000", "1500000" -> "1.500.000"
 */
export function formatThousandSeparator(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "";
  const cleaned = value.toString().replace(/\D/g, "");
  if (!cleaned) return "";
  return new Intl.NumberFormat("id-ID").format(Number(cleaned));
}

/**
 * Parse string dengan pemisah ribuan menjadi angka murni
 * Contoh: "10.000" -> 10000
 */
export function parseThousandSeparator(value: string | null | undefined): number {
  if (!value) return 0;
  const cleaned = value.replace(/\D/g, "");
  return cleaned ? parseInt(cleaned, 10) : 0;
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
