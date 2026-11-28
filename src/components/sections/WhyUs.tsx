"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";

/** Pet razloga, po jedan odgovor na svaki tipičan prigovor kupca. */
const points = [
  {
    title: "Prvo predlog, pa odluka",
    description:
      "Pre početka rada dobijate predlog rešenja, plan i jasnu ponudu. Odluku donosite tek kada tačno znate šta dobijate.",
  },
  {
    title: "Iskustvo iz prodaje",
    description:
      "15 godina u prodaji i sopstvena online prodavnica, rs-dobrila.com. Sajt planiramo tako da donosi upite i porudžbine.",
  },
  {
    title: "Sajt povezan sa prodajom",
    description:
      "Razmišljamo i o tome kako dolazite do kupaca: pretraga, oglasi i merenje posete, da znate šta vam sajt donosi.",
  },
  {
    title: "Znate šta dobijate i koliko plaćate",
    description:
      "Obim posla, rokovi i cena su jasno navedeni u ponudi pre nego što krenemo.",
  },
  {
    title: "Ostajemo uz vas i posle objave",
    description:
      "Tehnička ažuriranja i izmene sadržaja nastavljamo kroz održavanje, prema obimu koji dogovorimo.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function WhyUs() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.35"],
  });
  // kartica se pri skrolovanju širi od uvučenih ivica do pune širine
  const inset = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const clipPath = useTransform(
    inset,
    (v) => `inset(0% ${v}% round 3.5rem)`,
  );

  return (
    <section id="work" className="bg-white px-4 py-14 sm:px-8 md:py-20">
      <motion.div
        ref={cardRef}
        style={{ clipPath }}
        className="relative mx-auto max-w-7xl overflow-hidden bg-background px-6 py-16 text-white sm:px-12 md:py-24"
      >
        {/* blagi žuti sjaj */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent opacity-[0.07] blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* zaglavlje */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.2em] text-accent-light"
              >
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="h-1.5 w-1.5 rounded-full bg-mist" />
                Zašto mi
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-6xl"
              >
                Zašto baš <span className="text-accent-light">mi?</span>
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-md text-lg leading-relaxed text-white/65 lg:justify-self-end"
            >
              Ne radimo po šablonu. Sajt planiramo oko vašeg poslovanja i
              ostajemo uz vas i kada bude objavljen.
            </motion.p>
          </div>

          {/* računar: krugovi u jednom redu, povezani linijom */}
          <div className="relative mt-20 hidden lg:block">
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute left-[10%] right-[10%] top-12 h-0.5 origin-left bg-accent"
            />
            <ol className="relative grid grid-cols-5 gap-6">
              {points.map((point, index) => (
                <motion.li
                  key={point.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 * index }}
                  className="flex flex-col items-center text-center"
                >
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-surface shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-background font-heading text-2xl font-extrabold text-white ring-1 ring-white/10">
                      {pad(index + 1)}
                    </span>
                  </span>
                  <p className="mt-6 font-heading text-lg font-bold leading-snug">
                    {point.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {point.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* telefon i tablet: uspravna linija */}
          <ol className="relative mt-14 space-y-10 lg:hidden">
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute bottom-10 left-8 top-8 w-0.5 origin-top bg-accent"
            />
            {points.map((point, index) => (
              <motion.li
                key={point.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="relative flex gap-5"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-background ring-[6px] ring-surface">
                  <span className="font-heading text-lg font-extrabold">
                    {pad(index + 1)}
                  </span>
                </span>
                <div className="pt-2">
                  <p className="font-heading text-lg font-bold leading-snug">
                    {point.title}
                  </p>
                  <p className="mt-2 text-white/60">{point.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 flex justify-center"
          >
            <Button href="#contact" variant="cta">
              Zatražite ponudu
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
