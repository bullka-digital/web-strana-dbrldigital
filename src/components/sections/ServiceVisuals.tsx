/**
 * Ilustracije za kartice usluga. Crtane su u kodu (bez slika), u boji
 * palete sajta. Brojevi i stavke su ilustrativni, ne stvarni podaci.
 */

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="w-full overflow-hidden rounded-2xl border border-background/10 bg-white shadow-[0_24px_60px_-20px_rgba(8,10,18,0.35)]"
    >
      {children}
    </div>
  );
}

function BrowserBar() {
  return (
    <div className="flex items-center gap-1.5 border-b border-background/10 bg-mist/40 px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-background/20" />
      <span className="h-2.5 w-2.5 rounded-full bg-background/20" />
      <span className="h-2.5 w-2.5 rounded-full bg-background/20" />
      <span className="ml-3 h-4 flex-1 rounded-full bg-white" />
    </div>
  );
}

export function WebsiteVisual() {
  return (
    <Frame>
      <BrowserBar />
      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="h-3 w-16 rounded-full bg-background" />
          <div className="flex gap-3">
            <span className="h-2 w-10 rounded-full bg-background/20" />
            <span className="h-2 w-10 rounded-full bg-background/20" />
            <span className="h-2 w-10 rounded-full bg-background/20" />
          </div>
        </div>
        <div className="mt-8 space-y-3">
          <span className="block h-5 w-4/5 rounded-full bg-background" />
          <span className="block h-5 w-3/5 rounded-full bg-background" />
          <span className="block h-2.5 w-2/3 rounded-full bg-background/20" />
        </div>
        <span className="mt-6 inline-block rounded-full bg-accent px-5 py-2 text-xs font-bold text-background">
          Pošaljite upit
        </span>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {["Usluge", "Reference", "Kontakt"].map((label) => (
            <div key={label} className="rounded-xl bg-mist/50 p-3">
              <span className="block h-6 w-6 rounded-lg bg-white" />
              <span className="mt-3 block text-[11px] font-semibold text-background/70">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ShopVisual() {
  return (
    <Frame>
      <BrowserBar />
      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[1fr_9rem]">
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl bg-mist/40 p-2.5">
              <div className="aspect-[4/3] rounded-lg bg-white sm:aspect-square" />
              <span className="mt-2 block h-2 w-3/4 rounded-full bg-background/30" />
              <div className="mt-2 flex items-center justify-between">
                <span className="whitespace-nowrap text-[10px] font-bold text-background">
                  {["2.490", "1.290", "3.990", "990"][i]} RSD
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-background">
                  +
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-xl border border-background/10 p-3">
          <span className="text-xs font-bold text-background">Korpa (2)</span>
          <div className="mt-3 space-y-2">
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-md bg-mist/60" />
                <span className="h-2 flex-1 rounded-full bg-background/20" />
              </div>
            ))}
          </div>
          <div className="mt-auto border-t border-background/10 pt-3">
            <div className="flex justify-between text-[11px] text-background/60">
              <span>Ukupno</span>
              <span className="font-bold text-background">3.780 RSD</span>
            </div>
            <span className="mt-2 block rounded-full bg-background py-1.5 text-center text-[11px] font-bold text-white">
              Poruči
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function AppVisual() {
  const bars = [38, 52, 45, 68, 60, 82, 74, 92];
  return (
    <Frame>
      <div className="grid grid-cols-[3.5rem_1fr]">
        <div className="flex flex-col items-center gap-3 bg-background py-5">
          <span className="h-7 w-7 rounded-full bg-accent" />
          <span className="mt-2 h-1.5 w-6 rounded-full bg-accent" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-1.5 w-6 rounded-full bg-white/25" />
          ))}
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-background">
              Kontrolna tabla
            </span>
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-background">
              UŽIVO
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              ["Upiti ovog meseca", "128"],
              ["Otvoreni nalozi", "24"],
              ["Završeno na vreme", "96%"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-mist/40 p-2.5">
                <span className="block text-[10px] leading-tight text-background/60">
                  {label}
                </span>
                <span className="mt-1 block text-lg font-extrabold text-background">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-24 items-end gap-1.5 rounded-xl bg-mist/30 p-3">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-accent"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-3 space-y-1.5">
            {[
              ["NA-0142", "Ponuda poslata", "bg-mist"],
              ["NA-0143", "U obradi", "bg-accent"],
            ].map(([id, status, color]) => (
              <div
                key={id}
                className="flex items-center justify-between rounded-lg bg-mist/20 px-3 py-1.5"
              >
                <span className="font-mono text-[10px] text-background/60">{id}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold text-background ${color}`}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function MaintenanceVisual() {
  const checks = [
    "Sajt dostupan",
    "SSL sertifikat važi",
    "Rezervna kopija napravljena",
    "Ažuriranja instalirana",
  ];
  return (
    <Frame>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-background">
            Stanje sajta
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-background/70">
            <span className="h-2 w-2 rounded-full bg-accent ring-4 ring-accent/30" />
            Sve radi
          </span>
        </div>
        <ul className="mt-5 space-y-2.5">
          {checks.map((check) => (
            <li
              key={check}
              className="flex items-center gap-3 rounded-xl bg-mist/40 px-4 py-3"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-background">
                ✓
              </span>
              <span className="text-xs font-medium text-background">{check}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-xl border border-background/10 p-4">
          <span className="text-[11px] text-background/60">Izmena sadržaja</span>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 flex-1 rounded-full bg-background/10">
              <span className="block h-2 w-3/4 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-bold text-background">75%</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}
