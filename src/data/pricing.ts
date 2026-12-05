/**
 * Cenovnik i ponuda za sekciju #pricing.
 *
 * Paket se prikazuje tek kada ima naziv i cenu. Dok nijedan paket nije
 * popunjen, sekcija #pricing i stavka „Cenovnik“ u navigaciji se ne prikazuju.
 */

export type PricingPackage = {
  /** npr. "Izrada sajta" */
  name: string;
  /** npr. "Od 390 €" */
  price: string;
  /** Precrtana stara cena, opciono, npr. "520 €" */
  oldPrice?: string;
  /** npr. "jednokratno" ili "godišnje" */
  priceNote?: string;
  /** Kratak opis paketa, opciono */
  description?: string;
  /** Šta je uključeno */
  features: string[];
  /** Tekst dugmeta (podrazumevano „Zatražite ponudu“) */
  cta?: string;
  /** Bedž u signalnoj boji, npr. "−35%" */
  badge?: string;
  /** Istaknut paket (ljubičasta pozadina) */
  highlighted?: boolean;
  /** Prikazuje se u posebnom redu ispod paketa za izradu (npr. održavanje) */
  separate?: boolean;
};

export const pricingSection = {
  title: "Cenovnik",
  intro:
    "Tačna cena zavisi od obima projekta. Ovo su polazni paketi, a sve detalje dobijate u ponudi pre početka rada.",
};

/**
 * Ponuda koja smanjuje rizik za kupca (npr. besplatan demo ili analiza za 48h).
 * Prikazuje se iznad paketa kada je naslov popunjen.
 */
export const offer = {
  title: "Besplatan predlog sajta za 24 sata",
  description:
    "Pošaljite nam osnovne informacije i dobićete besplatan predlog sajta u roku od 24 sata — bez obaveze da ga kupite.",
};

export const pricingPackages: PricingPackage[] = [
  {
    name: "THE ONE",
    description:
      "Moderan i potpuno responzivan poslovni sajt na jednoj stranici, u HTML, CSS i JavaScript tehnologijama.",
    price: "280 €",
    priceNote: "jednokratno",
    features: [
      "1 stranica",
      "Prilagođen telefonu, tabletu i računaru",
      "Početna SEO postavka",
      "Svaka dodatna stranica 40 €",
    ],
    cta: "Zatražite besplatan predlog",
  },
  {
    name: "BIZZ",
    badge: "Najpopularniji izbor",
    description:
      "Poslovni sajt sa više stranica, povezanom kontakt formom i predlogom sadržaja koji pripremamo mi.",
    price: "350 €",
    priceNote: "jednokratno",
    features: [
      "Sve iz THE ONE paketa",
      "Dizajn i struktura po meri vaše firme",
      "3 stranice",
      "Kontakt forma povezana sa vašim emailom",
      "Predlog sadržaja sa naše strane",
      "Svaka dodatna stranica 30 €",
    ],
    cta: "Zatražite besplatan predlog",
    highlighted: true,
  },
  {
    name: "PREMIUM",
    description:
      "Sajt po meri vašeg brenda, sa maksimalnom optimizacijom, zaštitom i održavanjem uključenim u cenu.",
    price: "850 €",
    priceNote: "jednokratno",
    features: [
      "Sve iz BIZZ paketa",
      "20 stranica",
      "Custom dizajn od nule, po meri brenda",
      "Maksimalna optimizacija i testiranje brzine",
      "Praćenje Google regulative",
      "Osiguranje i zaštita sajta",
      "Detaljan mesečni izveštaj",
      "Besplatno CARE PLUS održavanje (bez mesečne naplate)",
    ],
    cta: "Zatražite besplatan predlog",
  },
];

export const visiblePackages = pricingPackages.filter(
  (pkg) => pkg.name.trim() && pkg.price.trim(),
);

export const mainPackages = visiblePackages.filter((pkg) => !pkg.separate);
export const separatePackages = visiblePackages.filter((pkg) => pkg.separate);

export const hasPricing = visiblePackages.length > 0;

/**
 * Paketi održavanja. Cena se unosi mesečno; godišnja cena (plaćanje
 * unapred) računa se automatski sa popustom iz `annualDiscount`.
 */
export type MaintenancePlan = {
  name: string;
  monthly: number;
  features: string[];
  highlighted?: boolean;
};

export const maintenance = {
  title: "Održavanje posle objave",
  intro:
    "Izaberite mesečno plaćanje ili uštedite 50% uz plaćanje godinu dana unapred.",
  annualDiscount: 0.5,
};

export const maintenancePlans: MaintenancePlan[] = [
  {
    name: "CARE",
    monthly: 14,
    features: [
      "Tehničko održavanje",
      "3 promene mesečno",
      "Odgovor i promene u roku od 48h",
    ],
  },
  {
    name: "CARE PLUS",
    monthly: 29,
    features: [
      "Tehničko održavanje",
      "10 promena mesečno",
      "Odgovor i promene u roku od 8 radnih sati",
    ],
    highlighted: true,
  },
];
