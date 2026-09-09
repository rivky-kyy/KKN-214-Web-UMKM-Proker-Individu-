"use server";

import cloudinary from "@/lib/cloudinary";
import type { UploadApiResponse } from "cloudinary";

/**
 * Server Action untuk mengunggah foto produk langsung dari Galeri / Kamera HP ke Cloudinary.
 * Menyimpan otomatis di folder: umkm-temonwetan/products/
 */
export async function uploadProductImageAction(
  formData: FormData
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const file = formData.get("file") as File | null;
    if (!file || file.size === 0) {
      return { success: false, error: "Berkas foto tidak ditemukan." };
    }

    // Validasi ukuran: maksimal 10 MB
    if (file.size > 10 * 1024 * 1024) {
      return {
        success: false,
        error: "Ukuran foto terlalu besar. Maksimal ukuran foto adalah 10 MB.",
      };
    }

    // Validasi tipe berkas
    if (!file.type.startsWith("image/")) {
      return {
        success: false,
        error: "Format berkas harus berupa gambar (JPG, PNG, atau WEBP).",
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "umkm-temonwetan/products",
          transformation: [
            { quality: "auto:good" },
            { fetch_format: "webp" },
          ],
        },
        (error, uploadResult) => {
          if (error || !uploadResult) {
            reject(error || new Error("Gagal mengunggah foto ke Cloudinary."));
          } else {
            resolve(uploadResult);
          }
        }
      );
      uploadStream.end(buffer);
    });

    return {
      success: true,
      url: result.secure_url,
    };
  } catch (err: any) {
    console.error("Cloudinary upload error:", err);
    return {
      success: false,
      error:
        err?.message ||
        "Gagal mengunggah foto ke server. Pastikan koneksi internet aktif dan coba lagi.",
    };
  }
}

/**
 * Server Action untuk mengunggah foto sampul / profil toko UMKM ke Cloudinary.
 * Menyimpan otomatis di folder: umkm-temonwetan/profiles/
 */
export async function uploadCoverImageAction(
  formData: FormData
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const file = formData.get("file") as File | null;
    if (!file || file.size === 0) {
      return { success: false, error: "Berkas foto tidak ditemukan." };
    }

    if (file.size > 10 * 1024 * 1024) {
      return {
        success: false,
        error: "Ukuran foto terlalu besar. Maksimal ukuran foto adalah 10 MB.",
      };
    }

    if (!file.type.startsWith("image/")) {
      return {
        success: false,
        error: "Format berkas harus berupa gambar (JPG, PNG, atau WEBP).",
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "umkm-temonwetan/profiles",
          transformation: [
            { quality: "auto:good" },
            { fetch_format: "webp" },
          ],
        },
        (error, uploadResult) => {
          if (error || !uploadResult) {
            reject(error || new Error("Gagal mengunggah foto sampul ke Cloudinary."));
          } else {
            resolve(uploadResult);
          }
        }
      );
      uploadStream.end(buffer);
    });

    return {
      success: true,
      url: result.secure_url,
    };
  } catch (err: any) {
    console.error("Cloudinary profile upload error:", err);
    return {
      success: false,
      error:
        err?.message ||
        "Gagal mengunggah foto sampul. Pastikan koneksi internet aktif dan coba lagi.",
    };
  }
}
