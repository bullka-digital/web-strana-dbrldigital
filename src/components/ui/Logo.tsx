import Link from "next/link";
import clsx from "clsx";

export default function Logo({
  className,
  variant = "light",
  href = "#welcome",
}: {
  className?: string;
  href?: string;
  /** light: za tamnu pozadinu, dark: za svetlu (footer) */
  variant?: "light" | "dark";
}) {
  const box = variant === "light" ? "#ffffff" : "#080a12";
  const bar = variant === "light" ? "#080a12" : "#ffffff";
  return (
    <Link
      href={href}
      className={clsx(
        "flex shrink-0 items-center gap-2 whitespace-nowrap font-heading text-xl font-extrabold tracking-tight",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0 rounded-lg p-1.5"
        style={{ background: box }}
        aria-hidden
      >
        <rect x="3" y="12" width="4" height="9" rx="1" fill={bar} />
        <rect x="10" y="2" width="4" height="19" rx="1" fill={bar} />
        <rect x="17" y="7" width="4" height="14" rx="1" fill={bar} />
      </svg>
      dbrl digital
    </Link>
  );
}
