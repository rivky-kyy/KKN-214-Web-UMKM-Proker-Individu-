"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Camera, Upload, Trash2, CheckCircle2, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { uploadProductImageAction } from "@/domain/media/upload-actions";

interface ImageUploadPickerProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  required?: boolean;
  helperText?: string;
  uploadAction?: (
    formData: FormData
  ) => Promise<{ success: boolean; url?: string; error?: string }>;
}

export function ImageUploadPicker({
  value,
  onChange,
  label = "Foto Produk",
  required = false,
  helperText = "Format JPG, PNG, atau WEBP (Maks. 10 MB). Foto otomatis dioptimasi agar jernih & ringan.",
  uploadAction = uploadProductImageAction,
}: ImageUploadPickerProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(value || null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreviewUrl(value || null);
  }, [value]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset status
    setUploadError(null);
    setUploadSuccess(false);

    // Validasi tipe berkas
    if (!file.type.startsWith("image/")) {
      setUploadError("Format berkas harus berupa gambar (JPG, PNG, atau WEBP).");
      return;
    }

    // Validasi ukuran: maksimal 10MB
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Ukuran foto terlalu besar. Maksimal 10 MB.");
      return;
    }

    // Pratinjau lokal instan di browser
    const localBlobUrl = URL.createObjectURL(file);
    setPreviewUrl(localBlobUrl);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await uploadAction(formData);

      if (res.success && res.url) {
        setPreviewUrl(res.url);
        setUploadSuccess(true);
        onChange(res.url);
      } else {
        setUploadError(res.error || "Gagal mengunggah foto. Silakan coba lagi.");
      }
    } catch (err: any) {
      setUploadError("Terjadi gangguan jaringan saat mengunggah. Silakan coba lagi.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    setUploadSuccess(false);
    setUploadError(null);
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-bold uppercase text-[#0F242A]">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/jpg, image/webp"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Pilih foto produk"
      />

      {/* Main Upload Box */}
      {!previewUrl ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="group relative cursor-pointer border-2 border-dashed border-[#B8D7DF] hover:border-[#008BA9] bg-[#F7FAFC] hover:bg-[#E6F7FA]/40 rounded-2xl p-6 sm:p-8 text-center transition-all duration-200"
        >
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-2xs border border-[#D8E5EB] flex items-center justify-center text-[#008BA9] group-hover:scale-105 group-hover:border-[#008BA9] transition-transform">
              <Camera className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-bold text-[#00414F] group-hover:text-[#008BA9] transition-colors flex items-center justify-center gap-1.5">
                <Upload className="w-4 h-4" />
                <span>Pilih Foto dari Galeri / Jepret Kamera HP</span>
              </p>
              <p className="text-xs text-[#53707B] max-w-sm mx-auto">
                Klik di sini untuk langsung mengambil foto dari galeri HP atau kamera.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Preview Card */
        <div className="relative rounded-2xl border border-[#D8E5EB] bg-[#F7FAFC] p-3.5 flex flex-col sm:flex-row items-center gap-4">
          {/* Thumbnail Container */}
          <div className="relative w-28 h-28 sm:w-24 sm:h-24 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-[#D8E5EB]">
            <Image
              src={previewUrl}
              alt="Pratinjau Foto Produk"
              fill
              className="object-cover"
              sizes="112px"
            />

            {/* Uploading Overlay */}
            {isUploading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs flex flex-col items-center justify-center text-white text-center p-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#00BA88] mb-1" />
                <span className="text-[10px] font-bold">Mengunggah...</span>
              </div>
            )}
          </div>

          {/* Details & Actions */}
          <div className="flex-1 text-center sm:text-left space-y-1.5 w-full">
            {isUploading ? (
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-[#008BA9]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Sedang Mengunggah Foto ke Cloud...</span>
                </div>
                <p className="text-[11px] text-[#53707B]">
                  Foto sedang dikompresi dan dioptimasi secara otomatis.
                </p>
              </div>
            ) : uploadError ? (
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-red-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{uploadError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-bold text-[#008BA9] hover:underline inline-flex items-center gap-1 mt-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Coba Unggah Ulang</span>
                </button>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-[#008BA9]">
                  <CheckCircle2 className="w-4 h-4 text-[#00BA88]" />
                  <span>Foto Siap Digunakan</span>
                </div>
                <p className="text-[11px] text-[#53707B]">
                  Foto tersimpan rapi dan siap ditampilkan di katalog etalase UMKM.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-1 flex items-center justify-center sm:justify-start gap-2">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-xl border border-[#D8E5EB] bg-white hover:bg-[#E6F7FA] text-[#00414F] text-xs font-bold transition-colors inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#008BA9]" />
                <span>Ganti Foto</span>
              </button>

              <button
                type="button"
                disabled={isUploading}
                onClick={handleRemove}
                className="px-3 py-1.5 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 text-xs font-bold transition-colors inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Helper text */}
      {helperText && !uploadError && (
        <p className="text-[11px] text-[#53707B]">{helperText}</p>
      )}
    </div>
  );
}
