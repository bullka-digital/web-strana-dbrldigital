"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import AnimatedHeadline from "@/components/ui/AnimatedHeadline";

const headline = "Izrada sajtova za firme koje žele da rastu";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Poštujemo podešavanje „smanji pokrete“: video stoji na prvom kadru.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (media.matches) video.pause();
      else video.play().catch(() => {});
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <section
      id="welcome"
      className="relative flex min-h-svh items-center overflow-hidden px-8 pb-20 pt-36 md:pb-32 md:pt-40"
    >
      {/* video u pozadini */}
      <video
        ref={videoRef}
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/video/hero-poster.jpg"
      >
        <source
          src="/video/hero-mobile.mp4"
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>

      {/* tamni sloj za čitljivost teksta */}
      <div aria-hidden className="absolute inset-0 bg-background/15" />
      {/* mekan prelaz sa videa na belu sekciju ispod */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-white/40 to-white"
      />
      {/* blago tamnjenje samo iza teksta, da ostane čitljiv */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_center,rgba(8,10,18,0.6)_0%,rgba(8,10,18,0)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-4xl text-center [text-shadow:0_2px_18px_rgba(8,10,18,0.55)]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-white"
        >
          dbrl digital
        </motion.p>

        <h1
          className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl"
          aria-label={headline}
        >
          <AnimatedHeadline text={headline} highlight={["rastu"]} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mx-auto mt-8 max-w-4xl text-lg font-medium text-white md:text-xl"
        >
          <span className="block lg:whitespace-nowrap">
            Prvo dobijete predlog rešenja i jasnu ponudu, a tek onda odlučujete.
          </span>
          <span className="block lg:whitespace-nowrap">
            Poslovni sajtovi, online prodavnice i web aplikacije za firme u
            Srbiji.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-10 flex flex-col items-center gap-4 [text-shadow:none] sm:flex-row sm:justify-center"
        >
          <Button href="#contact" variant="cta">
            Zatražite ponudu
          </Button>
          <Button href="#contact" variant="primary">
            Besplatan predlog sajta za 24h
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
