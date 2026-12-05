"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Plutajuće dugme dole levo: pojavljuje se kada posetilac skroluje
 * ispod prvog ekrana i skriva se dok je kontakt sekcija vidljiva.
 */
export default function FloatingCta() {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("welcome");
    const contact = document.getElementById("contact");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const o = new IntersectionObserver(([entry]) =>
        setPastHero(!entry.isIntersecting),
      );
      o.observe(hero);
      observers.push(o);
    }
    if (contact) {
      const o = new IntersectionObserver(([entry]) =>
        setContactVisible(entry.isIntersecting),
      );
      o.observe(contact);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const show = pastHero && !contactVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-background shadow-lg shadow-black/40 transition-colors hover:bg-white hover:text-black"
        >
          Zatražite ponudu <span aria-hidden>↗︎</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
