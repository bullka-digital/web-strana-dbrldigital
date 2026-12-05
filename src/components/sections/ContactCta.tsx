"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ui/ContactForm";
import {
  CONTACT_EMAIL,
  CONTACT_FORM_ENDPOINT,
  CONTACT_PHONE,
  VIBER_ENABLED,
} from "@/data/site";
import { offer } from "@/data/pricing";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="px-8 py-24 text-center md:py-32"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-heading text-[1.7rem] font-extrabold uppercase leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-4xl md:text-6xl"
      >
        Spremni za
        <br />
        <span className="text-accent-light">digitalnu transformaciju?</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mt-6 max-w-2xl text-lg text-white/60"
      >
        Bilo da vam treba poslovni sajt, online prodavnica ili web
        aplikacija, tu smo da vam pomognemo od ideje do lansiranja — i dalje.
        Pošaljite nam upit i javićemo vam se sa predlogom i ponudom.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mx-auto mt-12 max-w-2xl"
      >
        {offer.description && (
          <div className="mb-6 flex items-start gap-4 rounded-2xl bg-accent p-5 text-left text-background">
            <span
              aria-hidden
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background font-heading text-sm font-extrabold text-accent"
            >
              24h
            </span>
            <p className="font-medium leading-snug">
              <span className="block font-heading text-lg font-extrabold">
                {offer.title}
              </span>
              {offer.description}
            </p>
          </div>
        )}
        {CONTACT_FORM_ENDPOINT && <ContactForm />}

        <div
          className={
            CONTACT_FORM_ENDPOINT
              ? "mt-8 text-sm text-white/60"
              : "text-lg text-white/60"
          }
        >
          <p>
            {CONTACT_FORM_ENDPOINT
              ? "Više volite direktan kontakt? Pišite nam ili pozovite:"
              : "Pišite nam ili pozovite:"}
          </p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-white underline underline-offset-4 hover:text-accent-light"
            >
              {CONTACT_EMAIL}
            </a>
            {CONTACT_PHONE && (
              <a
                href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, "")}`}
                className="font-semibold text-white underline underline-offset-4 hover:text-accent-light"
              >
                {CONTACT_PHONE}
              </a>
            )}
            {CONTACT_PHONE && VIBER_ENABLED && (
              <a
                href={`viber://chat?number=${encodeURIComponent(
                  CONTACT_PHONE.replace(/[^\d+]/g, ""),
                )}`}
                className="font-semibold text-white underline underline-offset-4 hover:text-accent-light"
              >
                Pišite nam na Viber ↗︎
              </a>
            )}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
