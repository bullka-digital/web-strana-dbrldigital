import clsx from "clsx";

type MarqueeProps = {
  items: string[];
  /** filled: žuta traka; light: bela traka sa žutim slovima; outline: krupan tekst u konturi */
  variant?: "filled" | "light" | "outline";
  /** Trajanje jednog prolaza u sekundama (veće = sporije) */
  duration?: number;
};

export default function Marquee({
  items,
  variant = "filled",
  duration = 30,
}: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div
      className={clsx(
        "relative overflow-hidden py-5",
        variant === "filled" && "bg-accent text-background",
        variant === "light" && "border-y border-background/10 bg-white",
        variant === "outline" && "border-y border-white/10",
      )}
    >
      <p className="sr-only">{items.join(", ")}</p>
      <div
        aria-hidden
        className="animate-marquee flex w-max"
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((item, index) => (
              <span
                key={`${copy}-${index}`}
                className={clsx(
                  "flex items-center whitespace-nowrap",
                  variant === "filled" &&
                    "px-6 text-sm font-semibold uppercase tracking-[0.2em]",
                  variant === "light" &&
                    "px-8 font-heading text-xl font-extrabold uppercase tracking-[0.15em] text-accent [text-shadow:0_0_1px_#080a12,0_1px_1px_rgba(8,10,18,0.9),0_3px_10px_rgba(8,10,18,0.35)] md:text-2xl",
                  variant === "outline" &&
                    "px-8 font-heading text-5xl font-extrabold uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.45)] md:text-7xl",
                )}
              >
                {item}
                <span
                  className={clsx(
                    "ml-12",
                    variant === "filled"
                      ? "text-background/60"
                      : variant === "light"
                        ? "text-background/40 [text-shadow:none]"
                        : "text-accent-light [-webkit-text-stroke:0]",
                  )}
                >
                  ✱
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
