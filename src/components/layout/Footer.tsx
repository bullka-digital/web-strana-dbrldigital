import Logo from "@/components/ui/Logo";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SOCIAL_LINKS,
  VIBER_ENABLED,
} from "@/data/site";
import { hasProjects } from "@/data/projects";
import { hasPricing } from "@/data/pricing";

const links = [
  { label: "Usluge", href: "/#services" },
  { label: "Zašto mi", href: "/#work" },
  ...(hasProjects ? [{ label: "Projekti", href: "/#projects" }] : []),
  ...(hasPricing ? [{ label: "Cenovnik", href: "/#pricing" }] : []),
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-8 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo href="/" />
          <p className="mt-4 max-w-sm text-white/70">
            Poslovni sajtovi, online prodavnice i web aplikacije za firme u
            Srbiji.
          </p>
        </div>

        <nav aria-label="Linkovi u podnožju">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            Navigacija
          </p>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-medium underline-offset-4 hover:text-accent hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            Kontakt
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium underline-offset-4 hover:text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            {CONTACT_PHONE && (
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, "")}`}
                  className="font-medium underline-offset-4 hover:text-accent hover:underline"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
            )}
            {CONTACT_PHONE && VIBER_ENABLED && (
              <li>
                <a
                  href={`viber://chat?number=${encodeURIComponent(
                    CONTACT_PHONE.replace(/[^\d+]/g, ""),
                  )}`}
                  className="font-medium underline-offset-4 hover:text-accent hover:underline"
                >
                  Pišite nam na Viber ↗︎
                </a>
              </li>
            )}
            {SOCIAL_LINKS.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline-offset-4 hover:text-accent hover:underline"
                >
                  {social.label} ↗︎
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-8 h-px bg-white/15" />
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-8 py-5 text-center text-sm text-white/60">
        <span>© {new Date().getFullYear()} DBRL DIGITAL</span>
        <span aria-hidden>·</span>
        <a
          href="/politika-privatnosti/"
          className="underline-offset-4 hover:text-accent hover:underline"
        >
          Politika privatnosti
        </a>
      </p>
    </footer>
  );
}
