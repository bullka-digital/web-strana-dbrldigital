/**
 * Česta pitanja. Isti tekstovi se koriste i za strukturirane podatke
 * (FAQPage) koje čitaju pretraživači.
 *
 * Pitanje se prikazuje tek kada ima i pitanje i odgovor.
 * `link` pretvara navedeni deo odgovora u link.
 */

import { maintenance, maintenancePlans, mainPackages } from "@/data/pricing";

// Cene u odgovorima se čitaju iz cenovnika, pa su uvek usklađene.
const packagesText = mainPackages
  .map((pkg) => `${pkg.name} ${pkg.price}`)
  .join(", ");
const maintenanceText = maintenancePlans
  .map(
    (plan) =>
      `${plan.name} (${plan.monthly} € mesečno, ${plan.features
        .filter((f) => !/^Tehničko/.test(f))
        .map((f) => f.replace(/ mesečno$/, ""))
        .join(", ")
        .toLowerCase()})`,
  )
  .join(" i ");
const discountPct = Math.round(maintenance.annualDiscount * 100);

export type Faq = {
  question: string;
  answer: string;
  link?: { text: string; href: string };
};

const allFaqs: Faq[] = [
  {
    question: "Kako funkcioniše besplatan predlog sajta?",
    answer:
      "Pošaljete nam osnovne informacije kroz formu na dnu stranice, a mi vam u roku od 24 sata šaljemo predlog sajta i ponudu. Predlog je besplatan i ne obavezuje vas na kupovinu.",
  },
  {
    question: "Koliko košta izrada sajta?",
    answer: `Imamo tri paketa: ${packagesText}. Tačnu cenu za vaš projekat dobijate u besplatnom predlogu, a šta svaki paket uključuje pogledajte u cenovniku.`,
    link: { text: "cenovniku", href: "#pricing" },
  },
  {
    question: "Šta treba da pripremim pre početka saradnje?",
    answer:
      "Dovoljno je da ukratko opišete firmu, svoje usluge ili proizvode i šta želite da sajt postigne. Ako nemate gotove tekstove i fotografije, dogovorićemo kako da ih pripremimo.",
  },
  {
    question: "Koliko traje izrada sajta/prodavnice?",
    answer:
      "Zavisi od obima projekta — jednostavan prezentacioni sajt obično traje 2-3 nedelje, dok web shop ili aplikacija mogu trajati 4-8 nedelja, u zavisnosti od funkcionalnosti.",
  },
  {
    question: "Da li mogu da tražim izmene pre i posle objave?",
    answer:
      "Da. Pre objave zajedno prolazimo kroz sajt i usklađujemo detalje. Posle objave izmene radimo kroz održavanje: 3 ili 10 promena mesečno, zavisno od paketa.",
  },
  {
    question: "Da li nudite podršku nakon lansiranja?",
    answer:
      `Da, nudimo redovno održavanje i podršku kako bi vaš sajt ili prodavnica uvek radili besprekorno. Na raspolaganju su dva paketa: ${maintenanceText}. Uz plaćanje godinu dana unapred dobijate ${discountPct}% popusta.`,
  },
  {
    question: "Da li sajt može da bude na više jezika?",
    answer:
      "Može. Broj jezika i način na koji se pripremaju prevodi dogovaramo u ponudi.",
  },
  {
    question: "Koje tehnologije koristite?",
    answer:
      "Tehnologiju biramo prema projektu. Za brze poslovne sajtove i web aplikacije najčešće koristimo Next.js i React, a za online prodavnice rešenje koje odgovara vašem asortimanu i načinu poručivanja.",
  },
  {
    question: "Da li imate iskustva sa vođenjem web shopa?",
    answer:
      "Da — mi lično vodimo sopstveni web shop, rs-dobrila.com, tako da tačno znamo kroz šta prolazite kao vlasnik online prodavnice.",
    link: { text: "rs-dobrila.com", href: "https://rs-dobrila.com" },
  },
];

export const faqs = allFaqs.filter(
  (faq) => faq.question.trim() && faq.answer.trim(),
);
