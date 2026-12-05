"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import { ecommerceDemoUrl } from "@/data/projects";
import {
  AppVisual,
  MaintenanceVisual,
  ShopVisual,
  WebsiteVisual,
} from "./ServiceVisuals";

type Service = {
  title: string;
  description: string;
  points: string[];
  cta: string;
  Visual: () => React.ReactElement;
  demoUrl?: string;
};

const services: Service[] = [
  {
    title: "Poslovni sajtovi",
    description:
      "Predstavite firmu, usluge i reference na sajtu koji kupcima olakšava da pošalju konkretan upit.",
    points: [
      "Jasna struktura usluga i referenci",
      "Kontakt forma i pozivi na akciju na pravim mestima",
      "Prilagođeno telefonu, tabletu i računaru",
      "Osnovna SEO podešavanja i brzo učitavanje",
    ],
    cta: "Zatražite ponudu za sajt",
    Visual: WebsiteVisual,
  },
  {
    title: "Online prodavnice",
    description:
      "Organizujte proizvode u pregledan katalog i ponudite kupcima jasan tok poručivanja. Načine plaćanja i dostave dogovaramo prema vašem poslovanju.",
    points: [
      "Pregledan katalog sa pretragom i kategorijama",
      "Jednostavna korpa i brzo poručivanje",
      "Plaćanje i dostava prema vašem poslovanju",
      "Iskustvo iz vođenja sopstvene online prodavnice",
    ],
    cta: "Zatražite ponudu za prodavnicu",
    Visual: ShopVisual,
    demoUrl: ecommerceDemoUrl,
  },
  {
    title: "Web aplikacije",
    description:
      "Digitalizujte konkretan poslovni proces, od evidencije i obrade upita do internih alata ili portala za korisnike.",
    points: [
      "Prilagođeno vašim procesima, a ne obrnuto",
      "Evidencija, upiti i izveštaji na jednom mestu",
      "Pristup za zaposlene ili portal za klijente",
      "Razvoj korak po korak, uz vaše uvide",
    ],
    cta: "Zatražite ponudu za aplikaciju",
    Visual: AppVisual,
  },
  {
    title: "Održavanje",
    description:
      "Dogovorite tehnička ažuriranja i izmene sadržaja posle objave. Obim podrške, učestalost i vreme odziva definišemo u ponudi.",
    points: [
      "Tehnička ažuriranja i bezbednost",
      "Izmene sadržaja posle objave",
      "Hosting, SSL, domen i poslovni email",
      "Obim podrške i vreme odziva definisani u ponudi",
    ],
    cta: "Zatražite ponudu za održavanje",
    Visual: MaintenanceVisual,
  },
];

const AUTOPLAY_MS = 3000;

const pad = (n: number) => String(n).padStart(2, "0");

function ServiceContent({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <>
      <p className="font-mono text-sm tracking-wider text-background/50">
        {pad(index + 1)} / {pad(services.length)}
      </p>
      <h3 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
        {service.title}
      </h3>
      <p className="mt-4 text-lg font-medium leading-snug text-background/80">
        {service.description}
      </p>
      <ul className="mt-6 space-y-3">
        {service.points.map((point) => (
          <li key={point} className="flex gap-3 text-background/80">
            <span
              aria-hidden
              className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/30"
            />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href="#contact" variant="dark">
          {service.cta}
        </Button>
        {service.demoUrl && (
          <a
            href={service.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold uppercase tracking-wide underline-offset-4 hover:underline"
          >
            Pogledajte demo ↗︎
          </a>
        )}
      </div>
    </>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Automatsko smenjivanje (samo računar), dok je sekcija na ekranu.
  useEffect(() => {
    const el = desktopRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const autoplay = inView && !paused && !reducedMotion;

  useEffect(() => {
    if (!autoplay) return;
    const t = setTimeout(
      () => setActive((a) => (a + 1) % services.length),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(t);
  }, [autoplay, active]);

  // Prelazak mišem preko zatvorene kartice je otvara (uz malo kašnjenje,
  // da se kartice ne otvaraju dok miš samo prelazi preko njih).
  const hoverOpen = (index: number) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActive(index), 180);
  };
  const hoverCancel = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  return (
    <section id="services" className="px-8 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-light"
        >
          Usluge
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
        >
          Šta možemo da uradimo{" "}
          <span className="text-accent-light">za vašu firmu</span>
        </motion.h2>

        {/* Računar: horizontalna harmonika */}
        <div
          ref={desktopRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            hoverCancel();
          }}
          className="mt-12 hidden h-[36rem] gap-3 xl:flex"
        >
          {services.map((service, index) => {
            const isActive = active === index;
            const Visual = service.Visual;
            return (
              <div
                key={service.title}
                className={clsx(
                  "relative overflow-hidden rounded-3xl transition-[flex-grow,flex-basis,background-color] duration-500 ease-out",
                  isActive
                    ? "flex-[1_1_0%] bg-white text-background"
                    : "flex-[0_0_5.5rem] border border-white/10 bg-surface hover:border-accent/60",
                )}
              >
                {isActive ? (
                  <motion.div
                    key={`content-${index}`}
                    id={`service-panel-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    className="grid h-full min-w-[46rem] grid-cols-[1fr_1.05fr] items-center gap-10 p-10"
                  >
                    <div>
                      <ServiceContent service={service} index={index} />
                    </div>
                    <Visual />
                    {/* traka napretka do sledeće kartice */}
                    {autoplay && (
                      <span
                        key={`progress-${index}`}
                        aria-hidden
                        className="animate-service-progress absolute bottom-0 left-0 h-1 bg-accent"
                        style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      />
                    )}
                  </motion.div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    onMouseEnter={() => hoverOpen(index)}
                    onMouseLeave={hoverCancel}
                    aria-expanded={false}
                    aria-controls={`service-panel-${index}`}
                    className="flex h-full w-full flex-col items-center gap-6 py-8 text-white"
                  >
                    <span className="font-mono text-sm tracking-wider text-accent-light">
                      {pad(index + 1)}
                    </span>
                    <span className="font-heading text-2xl font-extrabold tracking-tight [writing-mode:vertical-rl]">
                      {service.title}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Telefon i tablet: kartice jedna ispod druge */}
        <div className="mt-10 space-y-3 xl:hidden">
          {services.map((service, index) => {
            const isActive = active === index;
            const Visual = service.Visual;
            return (
              <div
                key={service.title}
                className={clsx(
                  "overflow-hidden rounded-3xl transition-colors",
                  isActive
                    ? "bg-white text-background"
                    : "border border-white/10 bg-surface",
                )}
              >
                {!isActive && (
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={false}
                    className="flex w-full items-center gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-mono text-sm text-accent-light">
                      {pad(index + 1)}
                    </span>
                    <span className="flex-1 font-heading text-xl font-bold">
                      {service.title}
                    </span>
                    <span aria-hidden className="text-2xl leading-none">
                      +
                    </span>
                  </button>
                )}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="p-6 sm:p-8">
                        <ServiceContent service={service} index={index} />
                        <div className="mt-8">
                          <Visual />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-sm text-white/60"
        >
          <span className="font-medium text-white">UI/UX dizajn</span> je deo
          svake izrade: planiramo strukturu stranica, raspored i tok upita ili
          poručivanja tako da posetioci lako stignu do cilja.
        </motion.p>
      </div>
    </section>
  );
}
