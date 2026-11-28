"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { hasProjects } from "@/data/projects";
import { hasPricing } from "@/data/pricing";

const navItems = [
  { label: "O nama", href: "#about" },
  { label: "Usluge", href: "#services" },
  { label: "Zašto mi", href: "#work" },
  ...(hasProjects ? [{ label: "Projekti", href: "#projects" }] : []),
  ...(hasPricing ? [{ label: "Cenovnik", href: "#pricing" }] : []),
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#contact" },
];

type Pill = { left: number; width: number } | null;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [pill, setPill] = useState<Pill>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Koja sekcija je trenutno na ekranu (za tačku ispod linka).
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = navItems.findIndex(
            (item) => item.href === `#${entry.target.id}`,
          );
          if (index !== -1) setActiveIndex(index);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    const onTop = () => {
      if (window.scrollY < 200) setActiveIndex(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // Klizni marker prati link preko kog je miš.
  const movePill = useCallback((index: number | null) => {
    setHoverIndex(index);
    if (index === null) {
      setPill(null);
      return;
    }
    // položaj računamo u odnosu na listu (<ul>), ne na stavku (<li>)
    const li = linkRefs.current[index]?.parentElement;
    if (li) setPill({ left: li.offsetLeft, width: li.offsetWidth });
  }, []);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={clsx(
          "pointer-events-auto mx-auto max-w-7xl border border-white/15 bg-background/55 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_10px_30px_rgba(8,10,18,0.25)] backdrop-blur-xl backdrop-saturate-150 transition-[border-radius] duration-300",
          isMenuOpen ? "rounded-[1.75rem]" : "rounded-full",
        )}
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-5 pr-2">
          <Logo />

          <nav aria-label="Glavni meni" className="hidden xl:block">
            <ul
              className="relative flex items-center"
              onMouseLeave={() => movePill(null)}
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 rounded-full bg-white shadow-[0_4px_14px_-6px_rgba(8,10,18,0.4)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: pill?.width ?? 0,
                  transform: `translateX(${pill?.left ?? 0}px)`,
                  opacity: pill ? 1 : 0,
                }}
              />
              {navItems.map((item, index) => (
                <li key={item.href} className="relative">
                  <a
                    ref={(el) => {
                      linkRefs.current[index] = el;
                    }}
                    href={item.href}
                    onMouseEnter={() => movePill(index)}
                    onFocus={(e) => {
                      // fokus tastaturom pomera podlogu; klik mišem ne
                      if (e.currentTarget.matches(":focus-visible")) movePill(index);
                    }}
                    onBlur={() => movePill(null)}
                    onClick={(e) => {
                      movePill(null);
                      e.currentTarget.blur();
                    }}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={clsx(
                      "relative block whitespace-nowrap rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors duration-300",
                      hoverIndex === index ? "text-background" : "text-white/85",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={clsx(
                        "absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300",
                        activeIndex === index ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button href="#contact" variant="cta" className="px-5 py-3">
                Zatražite ponudu
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full transition-colors hover:bg-white/10 xl:hidden"
              aria-label={isMenuOpen ? "Zatvori meni" : "Otvori meni"}
              aria-expanded={isMenuOpen}
            >
              <span
                className={clsx(
                  "h-0.5 w-6 bg-white transition-transform duration-300",
                  isMenuOpen && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={clsx(
                  "h-0.5 w-6 bg-white transition-opacity duration-300",
                  isMenuOpen && "opacity-0",
                )}
              />
              <span
                className={clsx(
                  "h-0.5 w-6 bg-white transition-transform duration-300",
                  isMenuOpen && "-translate-y-2 -rotate-45",
                )}
              />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            aria-label="Meni"
            className="flex flex-col gap-1 border-t border-white/10 px-3 pb-4 pt-3 xl:hidden"
          >
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white hover:text-background"
              >
                {item.label}
                {activeIndex === index && (
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                )}
              </a>
            ))}
            <Button
              href="#contact"
              variant="cta"
              className="mx-1 mt-2 w-fit sm:hidden"
              onClick={() => setIsMenuOpen(false)}
            >
              Zatražite ponudu
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
