/**
 * Daftar 7 Pedukuhan / Wilayah Dusun Resmi di Kalurahan Temon Wetan
 * Sumber: Website Resmi Pemerintah Kalurahan Temon Wetan (temonwetan-kulonprogo.desa.id)
 */
export const OFFICIAL_HAMLET_NAMES: string[] = [
  "Kaligondang",
  "Gandri",
  "Jogahan",
  "Jatikontal",
  "Kaliawen",
  "Temon",
  "Kaliwangan",
];

export type OfficialHamlet = (typeof OFFICIAL_HAMLET_NAMES)[number];

export function getHamletLabel(hamletName?: string | null): string {
  if (!hamletName) return "";
  const found = OFFICIAL_HAMLET_NAMES.find(
    (h) => h.toLowerCase() === hamletName.trim().toLowerCase()
  );
  return found || hamletName;
}
