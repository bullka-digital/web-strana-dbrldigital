"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import {
  hasPricing,
  offer,
  mainPackages,
  maintenance,
  maintenancePlans,
  pricingSection,
  separatePackages,
} from "@/data/pricing";

/** 14.5 -> "14,50", 72 -> "72" */
const formatEur = (n: number) =>
  Number.isInteger(n)
    ? String(n)
    : n.toLocaleString("sr-RS", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

function Maintenance() {
  const [yearly, setYearly] = useState(false);
  if (maintenancePlans.length === 0) return null;
  const discountPct = Math.round(maintenance.annualDiscount * 100);

  return (
    <div className="mt-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-heading text-2xl font-extrabold tracking-tight md:text-3xl">
            {maintenance.title}
          </h3>
          <p className="mt-2 max-w-xl text-background/70">{maintenance.intro}</p>
        </div>

        <div
          role="group"
          aria-label="Način plaćanja"
          className="relative grid w-full grid-cols-2 rounded-full bg-mist/60 p-1.5 sm:w-auto"
        >
          {/* klizač ispod izabrane opcije */}
          <span
            aria-hidden
            className={clsx(
              "absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-background shadow-md transition-transform duration-300 ease-out",
              yearly && "translate-x-full",
            )}
          />
          {[
            { label: "Mesečno", value: false },
            { label: `Godišnje −${discountPct}%`, value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => setYearly(option.value)}
              aria-pressed={yearly === option.value}
              className={clsx(
                "relative whitespace-nowrap rounded-full px-8 py-4 text-base font-bold transition-colors duration-300",
                yearly === option.value
                  ? "text-white"
                  : "text-background/70 hover:text-background",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {maintenancePlans.map((plan) => {
          const yearlyPrice = plan.monthly * 12 * (1 - maintenance.annualDiscount);
          return (
            <motion.li
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={clsx(
                "flex flex-col rounded-2xl bg-background p-8 text-white",
                plan.highlighted && "ring-2 ring-accent",
              )}
            >
              <p className="font-heading text-xl font-bold">{plan.name}</p>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-heading text-4xl font-extrabold">
                  {formatEur(yearly ? yearlyPrice : plan.monthly)} €
                </span>
                <span className="text-sm opacity-75">
                  {yearly ? "godišnje, unapred" : "mesečno"}
                </span>
              </p>
              <p className="mt-1 min-h-5 text-sm text-accent-light">
                {yearly
                  ? `= ${formatEur(yearlyPrice / 12)} € mesečno, umesto ${formatEur(plan.monthly)} €`
                  : ""}
              </p>
              <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden className="text-accent-light">
                      ✓
                    </span>
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Pricing() {
  if (!hasPricing) return null;

  return (
    <section id="pricing" className="bg-white px-8 py-14 text-background md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-background/60">
          Ponuda
        </p>
        {pricingSection.title && (
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 font-heading text-4xl font-extrabold tracking-tight md:text-5xl"
          >
            {pricingSection.title}
          </motion.h2>
        )}

        {pricingSection.intro && (
          <p className="mt-6 max-w-2xl text-lg text-background/70">
            {pricingSection.intro}
          </p>
        )}

        {offer.title && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 rounded-2xl bg-accent p-6"
          >
            <p className="font-heading text-xl font-bold">
              {offer.title}
            </p>
            {offer.description && (
              <p className="mt-2 text-background/80">{offer.description}</p>
            )}
          </motion.div>
        )}

        <ul
          className={clsx(
            "mt-10 grid gap-6",
            mainPackages.length === 2 && "md:grid-cols-2",
            mainPackages.length >= 3 && "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {mainPackages.map((pkg, index) => (
            <motion.li
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={clsx(
                "relative flex flex-col rounded-2xl p-8",
                pkg.highlighted
                  ? "bg-accent text-background"
                  : "bg-background text-white",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={clsx(
                    "font-heading text-sm font-bold",
                    pkg.highlighted ? "opacity-70" : "text-accent-light",
                  )}
                >
                  0{index + 1}
                </span>
                {pkg.badge && (
                  <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-accent">
                    {pkg.badge}
                  </span>
                )}
              </div>
              <p className="mt-3 font-heading text-2xl font-bold">{pkg.name}</p>
              {pkg.description && (
                <p className="mt-2 text-sm opacity-75">{pkg.description}</p>
              )}

              <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {pkg.oldPrice && (
                  <span className="text-lg line-through opacity-60">
                    {pkg.oldPrice}
                  </span>
                )}
                <span className="font-heading text-4xl font-extrabold">
                  {pkg.price}
                </span>
                {pkg.priceNote && (
                  <span className="text-sm opacity-75">{pkg.priceNote}</span>
                )}
              </p>

              {pkg.features.length > 0 && (
                <div
                  className={clsx(
                    "mt-6 border-t pt-6",
                    pkg.highlighted ? "border-background/15" : "border-white/15",
                  )}
                >
                <p className="font-heading text-sm font-bold">Uključuje:</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span
                        aria-hidden
                        className={pkg.highlighted ? "" : "text-accent-light"}
                      >
                        ✓
                      </span>
                      <span className="opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
                </div>
              )}

              <div className="mt-auto pt-8">
                <Button
                  href="#contact"
                  variant={pkg.highlighted ? "dark" : "primary"}
                >
                  {pkg.cta ?? "Zatražite ponudu"}
                </Button>
              </div>
            </motion.li>
          ))}
        </ul>

        <Maintenance />

        {/* ostali posebni paketi: širok red */}
        {separatePackages.map((pkg) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-6 grid gap-8 rounded-2xl bg-background p-8 text-white md:p-10 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center"
          >
            <div>
              <p className="font-heading text-2xl font-bold">{pkg.name}</p>
              {pkg.description && (
                <p className="mt-2 text-sm opacity-75">{pkg.description}</p>
              )}
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-heading text-4xl font-extrabold">
                  {pkg.price}
                </span>
                {pkg.priceNote && (
                  <span className="text-sm opacity-75">{pkg.priceNote}</span>
                )}
              </p>
            </div>

            {pkg.features.length > 0 && (
              <div className="border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="font-heading text-sm font-bold">Uključuje:</p>
                <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span aria-hidden className="text-accent-light">
                        ✓
                      </span>
                      <span className="opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <Button href="#contact" variant="primary">
                {pkg.cta ?? "Zatražite ponudu"}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
