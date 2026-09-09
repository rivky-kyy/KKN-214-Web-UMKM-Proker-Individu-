"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { submitRegistrationAction, SubmitRegistrationData } from "@/domain/submissions/actions";
import { formatRupiah, formatThousandSeparator } from "@/lib/utils/format";
import { ImageUploadPicker } from "@/components/common/ImageUploadPicker";
import { uploadCoverImageAction } from "@/domain/media/upload-actions";
import Link from "next/link";
import {
  User,
  Store,
  MapPin,
  Package,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Save,
  ShieldCheck,
  Clock,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { getHamletLabel } from "@/domain/umkm/hamlets";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface RegistrationWizardProps {
  categories: Category[];
  hamlets: string[];
}

export function RegistrationWizard({ categories, hamlets }: RegistrationWizardProps) {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successData, setSuccessData] = useState<{ submissionId: string; umkmName: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState<SubmitRegistrationData>({
    owner: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
    },
    umkm: {
      name: "",
      categoryId: categories[0]?.id || "",
      summary: "",
      description: "",
      coverImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
      logoImage: "",
    },
    location: {
      hamlet: hamlets[0] || "Kaligondang",
      addressLine: "",
      addressPublic: true,
    },
    contact: {
      whatsapp: "",
      phonePublic: true,
    },
    product: {
      name: "",
      priceAmount: 20000,
      description: "",
      imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
    },
    opensAt: "08:00",
    closesAt: "17:00",
    operatingDays: "mon-sat",
  });

  // Load draft from localStorage if available
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem("umkm_registration_draft");
      if (savedDraft) {
        setFormData(JSON.parse(savedDraft));
      }
    } catch {}
  }, []);

  const saveDraftLocally = () => {
    try {
      localStorage.setItem("umkm_registration_draft", JSON.stringify(formData));
      alert("Draf pengajuan Anda berhasil disimpan di browser!");
    } catch {}
  };

  const stepsConfig = [
    { num: 1, label: "Data Pemilik", icon: User },
    { num: 2, label: "Profil UMKM", icon: Store },
    { num: 3, label: "Lokasi & Kontak", icon: MapPin },
    { num: 4, label: "Produk Pertama", icon: Package },
    { num: 5, label: "Tinjau & Kirim", icon: CheckCircle2 },
  ];

  const handleNext = () => {
    setErrorMessage("");
    // Validasi sederhana per tahap
    if (step === 1) {
      if (!formData.owner.fullName || !formData.owner.phone || !formData.owner.email) {
        setErrorMessage("Mohon lengkapi nama lengkap, nomor telepon, dan email.");
        return;
      }
    } else if (step === 2) {
      if (!formData.umkm.name || !formData.umkm.summary || !formData.umkm.description) {
        setErrorMessage("Mohon lengkapi nama usaha, ringkasan, dan cerita usaha.");
        return;
      }
    } else if (step === 3) {
      if (!formData.location.addressLine || !formData.contact.whatsapp) {
        setErrorMessage("Mohon lengkapi alamat usaha dan nomor WhatsApp.");
        return;
      }
    } else if (step === 4) {
      if (!formData.product.name || !formData.product.priceAmount || !formData.product.description) {
        setErrorMessage("Mohon lengkapi nama produk, harga, dan deskripsi produk.");
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setErrorMessage("");
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage("");
    const res = await submitRegistrationAction(formData);
    setIsSubmitting(false);

    if (res.success && res.submissionId) {
      localStorage.removeItem("umkm_registration_draft");
      setSuccessData({
        submissionId: res.submissionId,
        umkmName: res.umkmName || formData.umkm.name,
      });
    } else {
      setErrorMessage(res.error || "Gagal mengirimkan pengajuan.");
    }
  };

  if (successData) {
    return (
      <div className="bg-white rounded-3xl border border-[#D8E5EB] p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-md">
        <div className="w-20 h-20 rounded-3xl bg-[#E6F7FA] text-[#008BA9] flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#008BA9] bg-[#E6F7FA] px-3 py-1 rounded-full">
            Pengajuan Berhasil Dikirim
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00414F]">
            Terima Kasih, {formData.owner.fullName}!
          </h2>
          <p className="text-sm text-[#53707B] leading-relaxed max-w-md mx-auto">
            Pengajuan etalase usaha <strong>"{successData.umkmName}"</strong> telah kami terima dengan nomor registrasi:
          </p>
          <div className="p-3 bg-[#EDF4F7] rounded-xl font-mono font-bold text-sm text-[#00414F] inline-block">
            {successData.submissionId}
          </div>
        </div>

        {/* Informasi Tahapan Selanjutnya */}
        <div className="bg-[#FBF7EE] p-5 rounded-2xl border border-[#D8E5EB] text-left text-xs sm:text-sm text-[#0F242A] space-y-3">
          <h4 className="font-bold text-[#00414F] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D08E0D]" />
            <span>Tahapan Selanjutnya:</span>
          </h4>
          <ul className="list-disc pl-5 space-y-1.5 text-[#53707B]">
            <li>Tim Admin Desa akan meninjau kelengkapan identitas dan foto usaha Anda (estimasi 1–3 hari kerja).</li>
            <li>Anda dapat memantau status pengajuan atau memperbaiki data melalui Dashboard Pemilik.</li>
            <li>Setelah disetujui, etalase usaha Anda akan langsung tayang aktif di website.</li>
          </ul>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard/pemilik"
            className="inline-flex items-center justify-center gap-2 bg-[#008BA9] hover:bg-[#006A82] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-colors"
          >
            <span>Buka Dashboard Pemilik</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#EDF4F7] hover:bg-[#D8E5EB] text-[#00414F] px-6 py-3.5 rounded-xl font-bold text-sm transition-colors"
          >
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#D8E5EB] shadow-md overflow-hidden">
      {/* Stepper Header */}
      <div className="bg-[#EDF4F7]/50 border-b border-[#D8E5EB] px-4 sm:px-8 py-6">
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {stepsConfig.map((s, idx) => {
            const Icon = s.icon;
            const isDone = step > s.num;
            const isCurrent = step === s.num;

            return (
              <div key={s.num} className="flex items-center gap-2 shrink-0">
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                    isCurrent
                      ? "bg-[#008BA9] text-white shadow-xs"
                      : isDone
                      ? "bg-[#E6F7FA] text-[#008BA9]"
                      : "bg-white text-[#53707B] border border-[#D8E5EB]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{s.num}</span>
                </div>
                {idx < stepsConfig.length - 1 && (
                  <div className="w-4 sm:w-8 h-[2px] bg-[#D8E5EB]" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content Area */}
      <div className="p-6 sm:p-10 space-y-6">
        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs sm:text-sm text-red-700 font-medium">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* STEP 1: DATA PEMILIK */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#00414F]">Tahap 1: Data Pemilik Usaha</h3>
              <p className="text-xs sm:text-sm text-[#53707B]">
                Informasi ini digunakan oleh Admin Desa untuk memverifikasi penanggung jawab usaha.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Nama Lengkap Pemilik *
                </label>
                <input
                  type="text"
                  required
                  value={formData.owner.fullName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      owner: { ...formData.owner, fullName: e.target.value },
                    })
                  }
                  placeholder="contoh: Ibu Rahayu Lestari"
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Nomor HP / WhatsApp *
                </label>
                <input
                  type="text"
                  required
                  value={formData.owner.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      owner: { ...formData.owner, phone: e.target.value },
                      contact: { ...formData.contact, whatsapp: e.target.value },
                    })
                  }
                  placeholder="contoh: 081234567890"
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.owner.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      owner: { ...formData.owner, email: e.target.value },
                    })
                  }
                  placeholder="contoh: rahayu@gmail.com"
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Kata Sandi Akun Baru
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.owner.password || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        owner: { ...formData.owner, password: e.target.value },
                      })
                    }
                    placeholder="Buat sandi untuk login kelola UMKM"
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl pl-3.5 pr-11 py-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#53707B] hover:text-[#008BA9] transition-colors focus:outline-none"
                    title={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: PROFIL UMKM */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#00414F]">Tahap 2: Profil & Identitas Usaha</h3>
              <p className="text-xs sm:text-sm text-[#53707B]">
                Jelaskan nama usaha, kategori, dan keunggulan produk yang Anda buat.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nama UMKM / Usaha *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.umkm.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        umkm: { ...formData.umkm, name: e.target.value },
                      })
                    }
                    placeholder="contoh: Keripik Balado Bu Siti"
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Kategori Usaha *
                  </label>
                  <select
                    value={formData.umkm.categoryId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        umkm: { ...formData.umkm, categoryId: e.target.value },
                      })
                    }
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Ringkasan Usaha (1–2 Kalimat Singkat) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.umkm.summary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      umkm: { ...formData.umkm, summary: e.target.value },
                    })
                  }
                  placeholder="contoh: Olahan keripik singkong renyah dengan aneka rempah tradisional."
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Cerita / Deskripsi Lengkap Usaha *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.umkm.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      umkm: { ...formData.umkm, description: e.target.value },
                    })
                  }
                  placeholder="Ceritakan proses pembuatan, keunggulan bahan baku lokal, atau sejarah usaha Anda..."
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              {/* Upload Foto Sampul / Tempat Usaha dari Galeri / Kamera */}
              <div className="pt-2">
                <ImageUploadPicker
                  label="Foto Sampul / Tempat Usaha (Kamera / Galeri HP)"
                  value={formData.umkm.coverImage}
                  onChange={(uploadedUrl) =>
                    setFormData({
                      ...formData,
                      umkm: { ...formData.umkm, coverImage: uploadedUrl },
                    })
                  }
                  helperText="Unggah foto warung, spanduk, gerobak, plang nama, atau tempat produksi usaha Anda."
                  uploadAction={uploadCoverImageAction}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: LOKASI & KONTAK */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#00414F]">Tahap 3: Lokasi & Kontak Penjual</h3>
              <p className="text-xs sm:text-sm text-[#53707B]">
                Atur bagaimana pembeli dapat menghubungi dan menemukan lokasi etalase Anda.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Wilayah Dusun *
                  </label>
                  <select
                    value={formData.location.hamlet}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: { ...formData.location, hamlet: e.target.value },
                      })
                    }
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                  >
                    {hamlets.map((h) => (
                      <option key={h} value={h}>
                        {getHamletLabel(h)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nomor WhatsApp Pemesanan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact.whatsapp}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, whatsapp: e.target.value },
                      })
                    }
                    placeholder="contoh: 081234567890"
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Alamat Lengkap Usaha *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.location.addressLine}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      location: { ...formData.location, addressLine: e.target.value },
                    })
                  }
                  placeholder="contoh: RT 02 / RW 01, Dekat Lapangan Desa, Dusun Krajan"
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              {/* Opsi Privasi Sesuai Invariant 8 & OD-006 */}
              <div className="p-4 bg-[#EDF4F7] rounded-2xl space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.location.addressPublic}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: { ...formData.location, addressPublic: e.target.checked },
                      })
                    }
                    className="w-4 h-4 text-[#008BA9] rounded"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-[#00414F]">
                    Tampilkan alamat lengkap secara terbuka kepada pengunjung
                  </span>
                </label>
                <p className="text-[11px] text-[#53707B] pl-7">
                  Jika tidak dicentang, hanya wilayah dusun yang akan ditampilkan demi privasi usaha rumahan.
                </p>
              </div>

              {/* Jam Operasional Toko (Opsional / Fleksibel) */}
              <div className="p-4 bg-[#FBF7EE] border border-[#D8E5EB] rounded-2xl space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#00414F]">
                  <Clock className="w-4 h-4 text-[#D08E0D]" />
                  <span>Jadwal Jam Operasional Toko (Bisa Diubah Kapan Saja)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[#53707B] mb-1 font-semibold">Hari Operasional</label>
                    <select
                      value={formData.operatingDays || "mon-sat"}
                      onChange={(e) =>
                        setFormData({ ...formData, operatingDays: e.target.value })
                      }
                      className="w-full bg-white border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:outline-none focus:border-[#008BA9]"
                    >
                      <option value="mon-sat">Senin - Sabtu (Minggu Libur)</option>
                      <option value="all-week">Setiap Hari Buka</option>
                      <option value="mon-fri">Senin - Jumat (Weekend Libur)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#53707B] mb-1 font-semibold">Jam Buka</label>
                    <input
                      type="time"
                      value={formData.opensAt || "08:00"}
                      onChange={(e) =>
                        setFormData({ ...formData, opensAt: e.target.value })
                      }
                      className="w-full bg-white border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:outline-none focus:border-[#008BA9]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#53707B] mb-1 font-semibold">Jam Tutup</label>
                    <input
                      type="time"
                      value={formData.closesAt || "17:00"}
                      onChange={(e) =>
                        setFormData({ ...formData, closesAt: e.target.value })
                      }
                      className="w-full bg-white border border-[#D8E5EB] rounded-xl p-2.5 text-xs text-[#0F242A] focus:outline-none focus:border-[#008BA9]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: PRODUK PERTAMA */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-[#00414F]">Tahap 4: Tambahkan Produk Pertama</h3>
              <p className="text-xs sm:text-sm text-[#53707B]">
                Masukkan minimal satu produk unggulan yang siap Anda tampilkan kepada calon pembeli.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Nama Produk Unggulan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.product.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        product: { ...formData.product, name: e.target.value },
                      })
                    }
                    placeholder="contoh: Keripik Singkong Balado 250g"
                    className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#0F242A]">
                    Harga Satuan (Rupiah) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#53707B] pointer-events-none">
                      Rp
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={
                        formData.product.priceAmount
                          ? formatThousandSeparator(formData.product.priceAmount)
                          : ""
                      }
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setFormData({
                          ...formData,
                          product: {
                            ...formData.product,
                            priceAmount: raw ? parseInt(raw, 10) : 0,
                          },
                        });
                      }}
                      placeholder="contoh: 20.000"
                      className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl pl-10 pr-3 py-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#0F242A]">
                  Deskripsi & Komposisi Produk *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.product.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      product: { ...formData.product, description: e.target.value },
                    })
                  }
                  placeholder="Jelaskan rasa, bahan baku, berat bersih, atau cara penyimpanan produk..."
                  className="w-full bg-[#FBF7EE] border border-[#D8E5EB] rounded-xl p-3 text-sm text-[#0F242A] focus:bg-white focus:border-[#008BA9]"
                />
              </div>

              {/* Upload Foto Produk Pertama dari Galeri / Kamera */}
              <div className="pt-2">
                <ImageUploadPicker
                  label="Foto Produk Unggulan (Opsional / Dari Galeri)"
                  value={formData.product.imageUrl}
                  onChange={(uploadedUrl) =>
                    setFormData({
                      ...formData,
                      product: { ...formData.product, imageUrl: uploadedUrl },
                    })
                  }
                  helperText="Warga cukup memilih foto produk dari Galeri HP atau jepret langsung lewat kamera."
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: TINJAU & KIRIM */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#00414F]">Tahap 5: Tinjau & Kirim Pengajuan</h3>
              <p className="text-xs sm:text-sm text-[#53707B]">
                Periksa kembali data Anda sebelum dikirimkan ke Admin Desa untuk proses verifikasi.
              </p>
            </div>

            {/* Preview Box */}
            <div className="bg-[#FBF7EE] rounded-2xl p-5 sm:p-6 border border-[#D8E5EB] space-y-4 text-sm text-[#0F242A]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#D8E5EB]">
                <div>
                  <span className="text-xs text-[#53707B] block">Pemilik Usaha:</span>
                  <strong>{formData.owner.fullName}</strong> ({formData.owner.phone})
                </div>
                <div className="flex items-center gap-3">
                  {formData.umkm.coverImage && (
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-[#D8E5EB] shrink-0">
                      <Image
                        src={formData.umkm.coverImage}
                        alt={formData.umkm.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  )}
                  <div>
                    <span className="text-xs text-[#53707B] block">Nama Usaha:</span>
                    <strong>{formData.umkm.name}</strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#D8E5EB]">
                <div>
                  <span className="text-xs text-[#53707B] block">Lokasi & Dusun:</span>
                  <span>{formData.location.hamlet}</span> — <span className="text-[#53707B]">{formData.location.addressLine}</span>
                </div>
                <div>
                  <span className="text-xs text-[#53707B] block">WhatsApp Pemesanan:</span>
                  <strong>{formData.contact.whatsapp}</strong>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {formData.product.imageUrl && (
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-[#D8E5EB] shrink-0">
                    <Image
                      src={formData.product.imageUrl}
                      alt={formData.product.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                )}
                <div>
                  <span className="text-xs text-[#53707B] block">Produk Pertama:</span>
                  <strong>{formData.product.name}</strong> —{" "}
                  <span className="text-[#D08E0D] font-bold">{formatRupiah(formData.product.priceAmount)}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#E6F7FA] border border-[#008BA9]/20 flex items-start gap-3 text-xs text-[#00414F]">
              <ShieldCheck className="w-5 h-5 text-[#008BA9] shrink-0 mt-0.5" />
              <span>
                Dengan mengirimkan formulir ini, Anda menyatakan bahwa data usaha dan produk yang diajukan adalah benar dan bersedia diverifikasi oleh tim pengelola desa.
              </span>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="pt-6 border-t border-[#D8E5EB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleBack}
                className="inline-flex items-center gap-2 py-3.5 px-5 rounded-xl border border-[#D8E5EB] bg-white hover:bg-[#EDF4F7] text-[#00414F] text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
            )}

            <button
              type="button"
              disabled={isSubmitting}
              onClick={saveDraftLocally}
              className="inline-flex items-center gap-1.5 py-3 px-4 rounded-xl text-xs font-semibold text-[#53707B] hover:text-[#0F242A] hover:bg-[#EDF4F7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Draf</span>
            </button>
          </div>

          <div>
            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 py-3.5 px-6 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <span>Lanjutkan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 py-3.5 px-8 rounded-xl bg-[#008BA9] hover:bg-[#006A82] text-white text-sm font-bold shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>Mengirimkan Pengajuan...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Kirim Pengajuan ke Admin</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
