/**
 * Projekti za sekciju #projects.
 *
 * Dodaj projekat ovde tek kada je spreman za javni prikaz:
 * - "Demo projekat": funkcionalan primer sa testnim podacima / simuliranom naplatom.
 * - "Sopstveni projekat": sopstveni webshop, samo kada je materijal spreman.
 * - "Klijentska referenca": npr. DIRECT TEAM, tek kada je sajt objavljen
 *   i klijent odobrio prikaz.
 *
 * Dok je lista prazna, sekcija #projects, stavka „Projekti“ u navigaciji
 * i link „Pogledajte projekte“ u prvom ekranu se ne prikazuju.
 */

export type ProjectLabel =
  | "Demo projekat"
  | "Sopstveni projekat"
  | "Klijentska referenca";

export type Project = {
  title: string;
  label: ProjectLabel;
  description: string;
  /** Šta posetilac može da isproba (za demo projekte). */
  tryItOut?: string;
  /** Napomena o testnim podacima ili simuliranoj naplati. */
  testNote?: string;
  /** Snimak ekrana sajta u /public (prikazuje se gornji deo, 16:9). */
  image?: string;
  /** Link do pregleda; izostavi ako pregled nije dostupan. */
  url?: string;
  /** Dodatne stavke, npr. ogranci kompanije. */
  details?: string[];
};

export const projects: Project[] = [
  {
    title: "DIRECT TEAM DOO",
    label: "Klijentska referenca",
    description:
      "Korporativni sajt kompanije i njena tri ogranka, zajedno sa logotipom. Izrađeno od nule u saradnji sa marketing službom DIRECT TEAM-a.",
    details: [
      "DIRECT STEEL",
      "DIRECT WOOD",
      "DIRECT DISTRIBUTION",
      "Izrada sajta",
      "Izrada logotipa",
    ],
    image: "/projects/directteam.jpg",
    url: "https://www.directteam.rs",
  },
  {
    title: "DOBRILA.COM",
    label: "Sopstveni projekat",
    description:
      "Naša online prodavnica koja za 3 godine rada ima preko 7.000 kupaca i preko 25.000 prodatih proizvoda.",
    details: ["Online prodavnica"],
    image: "/projects/dobrila.jpg",
    url: "https://rs-dobrila.com",
  },
];

/**
 * Link do funkcionalnog e-commerce demo primera za vizual u sekciji usluga.
 * Dok je prazan, dugme na vizualu se ne prikazuje.
 */
export const ecommerceDemoUrl: string | undefined = undefined;

export const hasProjects = projects.length > 0;
