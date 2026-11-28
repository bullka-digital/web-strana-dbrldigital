"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import Button from "@/components/ui/Button";
import { stats } from "@/data/proof";

/** 7000 -> "7.000" */
const formatNumber = (n: number) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {formatNumber(display)}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-mist px-8 py-14 text-background md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-background/60"
          >
            O nama
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl"
          >
            Većina digitalnih agencija zna da kuca kod.{" "}
            {/* žuta kao marker: žuto slovo na svetloj pozadini se ne vidi */}
            <span className="bg-accent box-decoration-clone px-2">
              Mi znamo i da prodajemo.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-background/75"
          >
            Sa 15 godina iskustva u prodaji i 5 godina u digitalnom razvoju, ne
            gradimo aplikacije, sajtove i prodavnice samo da lepo izgledaju —
            gradimo ih da donesu klijente i prodaju, da automatizuju i ubrzaju
            procese. Svaka odluka u dizajnu i funkcionalnosti vodi se pitanjem:
            &bdquo;Da li ovo pomaže poslovanju klijenta?&ldquo;
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8"
          >
            <Button href="#contact" variant="dark">
              Zatražite ponudu
            </Button>
          </motion.div>
        </div>

        <ul className="grid gap-4 md:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat, index) => (
            <motion.li
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="rounded-2xl bg-white p-6 shadow-sm lg:p-8"
            >
              <p className="font-heading text-6xl font-extrabold text-background md:text-5xl lg:text-7xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-background/70">{stat.label}</p>
              <div aria-hidden className="mt-4 h-1.5 w-12 rounded-full bg-accent" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
