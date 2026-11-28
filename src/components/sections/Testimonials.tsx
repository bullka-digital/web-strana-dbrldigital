"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/proof";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="bg-white px-8 py-14 text-background md:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl"
        >
          Utisci klijenata
        </motion.h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.li
              key={`${item.name}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="flex flex-col rounded-2xl bg-mist p-8"
            >
              <span aria-hidden className="font-heading text-5xl leading-none text-background/40">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-background/85">
                {item.quote}
              </blockquote>
              <div className="mt-6 border-t border-background/15 pt-4">
                <p className="font-heading font-bold">{item.name}</p>
                <p className="text-sm text-background/65">
                  {item.role}
                  {item.website && <> · {item.website}</>}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
