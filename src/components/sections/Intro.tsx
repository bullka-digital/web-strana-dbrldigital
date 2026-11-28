"use client";

import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section
      id="intro"
      className="bg-white px-8 pb-6 pt-16 text-background md:pb-8 md:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-4xl"
      >
        <p className="font-heading text-2xl font-bold italic leading-snug md:text-4xl">
          <span className="block">Sajt nije cilj sam po sebi.</span>
          <span className="mt-2 block text-background/55">
            Cilj je da vas kupac pronađe, odmah razume šta nudite i lako
            pošalje upit ili porudžbinu.
          </span>
          <span className="mt-3 block">
            {/* žuta kao marker iza teksta: žuto slovo na belom se ne bi videlo */}
            <span className="bg-accent box-decoration-clone px-2 py-0.5">
              Tako planiramo svaki projekat.
            </span>
          </span>
        </p>
        <p className="mt-8 font-heading text-sm font-semibold uppercase tracking-[0.3em] text-background/60">
          — DBRL DIGITAL
        </p>
      </motion.div>
    </section>
  );
}
