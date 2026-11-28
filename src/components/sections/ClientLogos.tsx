/* eslint-disable @next/next/no-img-element */
import { clientLogos } from "@/data/proof";

export default function ClientLogos() {
  if (clientLogos.length === 0) return null;

  return (
    <section className="bg-white px-8 py-14 text-background md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-background/60">
          Firme koje su nam ukazale poverenje
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {clientLogos.map((client) => (
            <li
              key={client.name}
              className="flex h-24 items-center justify-center rounded-2xl border border-background/10 bg-white px-6"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-12 w-auto max-w-full object-contain"
                />
              ) : (
                <span className="text-center font-heading text-lg font-extrabold tracking-tight text-[#080a12]">
                  {client.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
