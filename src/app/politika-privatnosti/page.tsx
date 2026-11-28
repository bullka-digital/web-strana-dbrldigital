import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Logo from "@/components/ui/Logo";
import { COMPANY, CONTACT_EMAIL, CONTACT_PHONE } from "@/data/site";

export const metadata: Metadata = {
  title: "Politika privatnosti | DBRL DIGITAL",
  description:
    "Kako DBRL DIGITAL prikuplja, koristi i čuva podatke koje nam pošaljete preko sajta.",
  alternates: { canonical: "https://dbrl-digital.com/politika-privatnosti/" },
  openGraph: {
    title: "Politika privatnosti | DBRL DIGITAL",
    url: "https://dbrl-digital.com/politika-privatnosti/",
  },
};

const EFFECTIVE_DATE = "28. novembar 2026.";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-heading text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-background/80">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicy() {
  const companyDetails = [
    COMPANY.address && `Adresa: ${COMPANY.address}`,
    COMPANY.pib && `PIB: ${COMPANY.pib}`,
    COMPANY.mb && `Matični broj: ${COMPANY.mb}`,
  ].filter(Boolean);

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-background px-6 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Logo href="/" />
          <Link
            href="/"
            className="text-sm font-medium text-white/80 underline-offset-4 hover:text-accent hover:underline"
          >
            ← Nazad na početnu
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-white px-6 py-16 text-background sm:px-8 md:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-background/60">
            Pravne informacije
          </p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
            Politika privatnosti
          </h1>
          <p className="mt-4 text-background/60">
            Važi od: {EFFECTIVE_DATE}
          </p>

          <Section title="1. Ko je rukovalac podacima">
            <p>
              Rukovalac podacima o ličnosti koje prikupljamo preko sajta
              dbrl-digital.com je <strong>{COMPANY.name}</strong>.
            </p>
            {companyDetails.length > 0 && (
              <ul className="list-none space-y-1">
                {companyDetails.map((detail) => (
                  <li key={detail as string}>{detail}</li>
                ))}
              </ul>
            )}
            <p>
              Za sva pitanja o podacima o ličnosti pišite nam na{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              {CONTACT_PHONE && <> ili nas pozovite na {CONTACT_PHONE}</>}.
            </p>
          </Section>

          <Section title="2. Koje podatke prikupljamo">
            <p>
              Kada nam pošaljete upit preko kontakt forme, prikupljamo podatke
              koje sami unesete:
            </p>
            <ul className="list-disc space-y-1 pl-6">
              <li>naziv firme i e-mail adresu,</li>
              <li>vrstu usluge, paket koji vas zanima i opis projekta,</li>
              <li>okvirni rok i budžet, ako ih navedete,</li>
              <li>
                način na koji želite da vam pošaljemo ponudu (mejl ili Viber) i
                broj telefona, ako izaberete Viber.
              </li>
            </ul>
            <p>
              Kada nas kontaktirate direktno mejlom, telefonom ili preko
              Vibera, obrađujemo podatke iz te poruke ili razgovora.
            </p>
            <p>
              Pri poseti sajtu, alati za merenje posete mogu da beleže
              tehničke podatke, kao što su vrsta uređaja i pregledača, posećene
              stranice i približna lokacija. Više o tome u tački 5.
            </p>
          </Section>

          <Section title="3. Zašto koristimo podatke">
            <ul className="list-disc space-y-1 pl-6">
              <li>
                da odgovorimo na vaš upit i pripremimo predlog sajta i ponudu,
              </li>
              <li>
                da vas kontaktiramo kanalom koji ste izabrali (mejl ili Viber),
              </li>
              <li>da pratimo i poboljšamo rad sajta.</li>
            </ul>
            <p>
              Podatke iz upita obrađujemo na osnovu vašeg zahteva da vam
              pošaljemo ponudu, odnosno radi preduzimanja radnji pre zaključenja
              ugovora. Podatke ne prodajemo i ne koristimo za slanje reklama bez
              vaše saglasnosti.
            </p>
          </Section>

          <Section title="4. Ko još ima pristup podacima">
            <p>
              Za slanje upita sa sajta koristimo servis{" "}
              <strong>Web3Forms</strong>, koji prosleđuje sadržaj forme na naš
              mejl. Sajt se nalazi na servisu <strong>GitHub Pages</strong>, a
              za merenje posete koristimo <strong>Google Tag Manager</strong>.
              Ovi pružaoci usluga mogu da obrađuju podatke i van Republike
              Srbije, u skladu sa svojim pravilima o zaštiti podataka.
            </p>
            <p>
              Osim njih, podatke ne prosleđujemo trećim licima, osim ako to
              zahteva zakon.
            </p>
          </Section>

          <Section title="5. Kolačići i merenje posete">
            <p>
              Sajt koristi Google Tag Manager, preko kog mogu da se učitaju
              alati za merenje posete (na primer Google Analytics). Ovi alati
              koriste kolačiće da bi prebrojali posete i razumeli kako se sajt
              koristi. Kolačiće možete obrisati ili blokirati u podešavanjima
              svog pregledača.
            </p>
          </Section>

          <Section title="6. Koliko dugo čuvamo podatke">
            <p>
              Podatke iz upita čuvamo onoliko koliko je potrebno da odgovorimo
              na upit i, ako postanete klijent, za vreme trajanja saradnje. Ako
              saradnja ne počne, podatke brišemo najkasnije 12 meseci od
              poslednjeg kontakta, osim ako zakon ne nalaže duže čuvanje.
            </p>
          </Section>

          <Section title="7. Vaša prava">
            <p>U skladu sa Zakonom o zaštiti podataka o ličnosti imate pravo da:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>saznate koje podatke o vama obrađujemo i dobijete kopiju,</li>
              <li>tražite ispravku netačnih podataka,</li>
              <li>tražite brisanje podataka ili ograničenje obrade,</li>
              <li>uložite prigovor na obradu,</li>
              <li>tražite prenos podataka drugom rukovaocu.</li>
            </ul>
            <p>
              Zahtev nam pošaljite na{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              . Ako smatrate da su vaša prava povređena, možete podneti
              pritužbu Povereniku za informacije od javnog značaja i zaštitu
              podataka o ličnosti (www.poverenik.rs).
            </p>
          </Section>

          <Section title="8. Izmene politike">
            <p>
              Ovu politiku možemo povremeno da izmenimo. Važeća verzija je uvek
              objavljena na ovoj stranici, sa datumom od kada važi.
            </p>
          </Section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
