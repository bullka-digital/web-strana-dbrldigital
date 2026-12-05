import Link from "next/link";
import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "outline-light" | "cta" | "dark";
  className?: string;
  onClick?: () => void;
  /** Strelica ↗︎ posle teksta (podrazumevano uključena). */
  arrow?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  arrow = true,
}: ButtonProps) {
  const classes = clsx(
        "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors duration-300",
        variant === "primary" && "bg-accent text-background hover:bg-white hover:text-black",
        variant === "outline" &&
          "border border-white/40 text-white hover:border-accent-light hover:text-accent-light",
        variant === "outline-light" &&
          "border border-white text-white hover:border-accent-light hover:text-accent-light",
        variant === "cta" && "bg-cta text-black hover:bg-accent hover:text-background",
        variant === "dark" && "bg-background text-white hover:bg-accent hover:text-background",
        className,
  );

  const content = (
    <>
      {children}
      {arrow && (
        <span
          aria-hidden
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          ↗︎
        </span>
      )}
    </>
  );

  // Linkovi na sekcije iste stranice (#kontakt...) su obični <a>:
  // next/link ne skroluje ponovo ako je ista adresa već u URL-u.
  if (href.startsWith("#")) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {content}
    </Link>
  );
}
