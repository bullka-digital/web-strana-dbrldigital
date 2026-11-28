type Tone = "white" | "mist" | "black";

const colors: Record<Tone, string> = {
  white: "#ffffff",
  mist: "var(--mist)",
  black: "var(--background)",
};

/** Mekan prelaz između dve sekcije različitih boja pozadine. */
export default function SectionFade({ from, to }: { from: Tone; to: Tone }) {
  return (
    <div
      aria-hidden
      className="h-20 md:h-28"
      style={{
        background: `linear-gradient(to bottom, ${colors[from]}, ${colors[to]})`,
      }}
    />
  );
}
