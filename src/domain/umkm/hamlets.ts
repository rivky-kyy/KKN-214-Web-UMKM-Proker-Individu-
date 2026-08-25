export interface HamletInfo {
  name: string;
  dukuh: string;
  label: string;
}

/**
 * Daftar 7 Pedukuhan Resmi & Nama Kepala Dukuh Kalurahan Temon Wetan
 * Sumber: Website Resmi Pemerintah Kalurahan Temon Wetan (temonwetan-kulonprogo.desa.id)
 */
export const OFFICIAL_HAMLETS: HamletInfo[] = [
  {
    name: "Kaligondang",
    dukuh: "Muh Abdul Aziz",
    label: "Kaligondang (Dukuh: Muh Abdul Aziz)",
  },
  {
    name: "Gandri",
    dukuh: "Rahmat Andi Wiyanto, S.Sos",
    label: "Gandri (Dukuh: Rahmat Andi Wiyanto, S.Sos)",
  },
  {
    name: "Jogahan",
    dukuh: "Parmono Hadi",
    label: "Jogahan (Dukuh: Parmono Hadi)",
  },
  {
    name: "Jatikontal",
    dukuh: "Wuri Isna Armajid",
    label: "Jatikontal (Dukuh: Wuri Isna Armajid)",
  },
  {
    name: "Kaliawen",
    dukuh: "Sri Purwantiningsih",
    label: "Kaliawen (Dukuh: Sri Purwantiningsih)",
  },
  {
    name: "Temon",
    dukuh: "Edi Purwanto",
    label: "Temon (Dukuh: Edi Purwanto)",
  },
  {
    name: "Kaliwangan",
    dukuh: "Ilham Alif Syahida, S.Si",
    label: "Kaliwangan (Dukuh: Ilham Alif Syahida, S.Si)",
  },
];

export const OFFICIAL_HAMLET_NAMES = OFFICIAL_HAMLETS.map((h) => h.name);

export function getHamletLabel(hamletName: string): string {
  const found = OFFICIAL_HAMLETS.find(
    (h) => h.name.toLowerCase() === hamletName.toLowerCase()
  );
  return found ? found.label : hamletName;
}

export function getDukuhName(hamletName: string): string | null {
  const found = OFFICIAL_HAMLETS.find(
    (h) => h.name.toLowerCase() === hamletName.toLowerCase()
  );
  return found ? found.dukuh : null;
}
