"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs, type Faq } from "@/data/faq";
import Button from "@/components/ui/Button";

function renderAnswer(faq: Faq) {
  if (!faq.link) return faq.answer;
  const [before, ...rest] = faq.answer.split(faq.link.text);
  if (rest.length === 0) return faq.answer;
  return (
    <>
      {before}
      <a
        href={faq.link.href}
        {...(faq.link.href.startsWith("#")
          ? {}
          : { target: "_blank", rel: "noopener noreferrer" })}
        className="font-semibold underline underline-offset-2 hover:bg-accent"
      >
        {faq.link.text}
      </a>
      {rest.join(faq.link.text)}
    </>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-mist px-8 py-14 text-background md:py-20"
    >
      {/* gradient blob */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-40 blur-3xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl"
        >
          Česta pitanja
        </motion.h2>

        <div className="mt-8 divide-y divide-background/15 border-t border-background/15">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="py-4"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-lg font-bold md:text-xl">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-background/30 text-xl text-background"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 leading-relaxed text-background/75">
                        {renderAnswer(faq)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading text-lg font-bold">
            Imate pitanje koje nije na listi?
          </p>
          <Button href="#contact" variant="dark">
            Pišite nam
          </Button>
        </div>
      </div>
    </section>
  );
}
