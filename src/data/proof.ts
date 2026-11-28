/**
 * Dokazi poverenja. Sekcija se prikazuje tek kada ima sadržaj,
 * i to samo stvaran sadržaj uz odobrenje klijenta.
 */

/** Klijenti za traku ispod prvog ekrana: naziv i opciono putanja do logotipa u /public. */
export const clientLogos: { name: string; logo?: string }[] = [
  { name: "DIRECT TEAM DOO", logo: "/logos/direct-team.png" },
  { name: "DOBRILA.COM", logo: "/logos/dobrila.png" },
  { name: "BIZ UP TEAM", logo: "/logos/bizupteam.png" },
  { name: "DBRL ACCOUNTING" },
];

export type Testimonial = {
  quote: string;
  name: string;
  /** Funkcija i firma, npr. "Vlasnik, Firma d.o.o." */
  role: string;
  /** Opciono: sajt klijenta */
  website?: string;
};

export const testimonials: Testimonial[] = [
  // {
  //   quote: "...",
  //   name: "...",
  //   role: "...",
  //   website: "...",
  // },
];

/** Brojke za sekciju „O nama“. Navodite samo ono što možete da potkrepite. */
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 15, suffix: "+", label: "godina iskustva u prodaji" },
  { value: 5, suffix: "+", label: "godina u digitalnom razvoju" },
  { value: 7000, suffix: "+", label: "kupaca u našoj online prodavnici" },
];
