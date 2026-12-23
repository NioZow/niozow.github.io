import type { Locale } from "@/i18n/config";

/** Text in both languages. */
export type Localized = Record<Locale, string>;

export type TimelineKind = "work" | "project" | "education" | "achievement";

export type TimelineEntry = {
  /** Start year. */
  start: number;
  /** End year, or `null` if ongoing. Omit for a single-year entry. */
  end?: number | null;
  kind: TimelineKind;
  title: Localized;
  /** Company, school or context. */
  place?: string;
  description: Localized;
  tags?: string[];
};

export type Project = {
  slug: string;
  name: string;
  year: number;
  summary: Localized;
  tags: string[];
  featured?: boolean;
  links?: { live?: string; source?: string };
};

// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT: apart from the 2026 entry, every entry below is a template. Replace the titles,
// years and descriptions with your own.
// ---------------------------------------------------------------------------

export const timeline: TimelineEntry[] = [
  {
    start: 2026,
    kind: "achievement",
    title: {
      en: "Beyond ACLs: Windows privilege escalation paths in BloodHound",
      fr: "Au-delà des ACL : les chemins d'élévation de privilèges Windows dans BloodHound",
    },
    place: "Synacktiv",
    description: {
      en: "Published research on Windows privileges that bypass ACL checks, and on mapping the privilege escalation paths they open with BloodHound.",
      fr: "Publication d'une recherche sur les privilèges Windows qui contournent les vérifications d'ACL, et sur la cartographie des chemins d'élévation qu'ils ouvrent avec BloodHound.",
    },
    tags: ["Windows", "BloodHound", "Active Directory"],
  },
  {
    start: 2025,
    end: null,
    kind: "work",
    title: { en: "Role title (placeholder)", fr: "Intitulé du poste (provisoire)" },
    place: "Company name",
    description: {
      en: "One or two sentences about what you do there and what you are proud of.",
      fr: "Une ou deux phrases sur ce que tu y fais et ce dont tu es fier.",
    },
    tags: ["TypeScript", "React"],
  },
  {
    start: 2024,
    kind: "achievement",
    title: { en: "Milestone (placeholder)", fr: "Étape marquante (provisoire)" },
    description: {
      en: "A talk, an award, a launch, a certification: anything worth a dot on the line.",
      fr: "Une conférence, un prix, un lancement, une certification : tout ce qui mérite un point sur la frise.",
    },
  },
  {
    start: 2023,
    end: 2024,
    kind: "project",
    title: { en: "Side project (placeholder)", fr: "Projet perso (provisoire)" },
    description: {
      en: "What you built, why, and what you learned.",
      fr: "Ce que tu as construit, pourquoi, et ce que tu en as appris.",
    },
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    start: 2021,
    end: 2024,
    kind: "education",
    title: { en: "Degree or course (placeholder)", fr: "Diplôme ou formation (provisoire)" },
    place: "School name",
    description: {
      en: "Field of study, and anything notable you did there.",
      fr: "Domaine d'études, et ce que tu y as fait de notable.",
    },
  },
];

export const projects: Project[] = [
  {
    slug: "project-one",
    name: "Project One",
    year: 2025,
    summary: {
      en: "Placeholder summary: what it is, who it is for, and what makes it interesting.",
      fr: "Résumé provisoire : ce que c'est, pour qui, et ce qui le rend intéressant.",
    },
    tags: ["Next.js", "TypeScript"],
    featured: true,
    links: { live: "https://example.com", source: "https://github.com/USERNAME/project-one" },
  },
  {
    slug: "project-two",
    name: "Project Two",
    year: 2024,
    summary: {
      en: "Placeholder summary: what it is, who it is for, and what makes it interesting.",
      fr: "Résumé provisoire : ce que c'est, pour qui, et ce qui le rend intéressant.",
    },
    tags: ["Rust", "CLI"],
    featured: true,
    links: { source: "https://github.com/USERNAME/project-two" },
  },
  {
    slug: "project-three",
    name: "Project Three",
    year: 2023,
    summary: {
      en: "Placeholder summary: what it is, who it is for, and what makes it interesting.",
      fr: "Résumé provisoire : ce que c'est, pour qui, et ce qui le rend intéressant.",
    },
    tags: ["Python", "Data"],
    featured: true,
  },
  {
    slug: "project-four",
    name: "Project Four",
    year: 2022,
    summary: {
      en: "Placeholder summary: what it is, who it is for, and what makes it interesting.",
      fr: "Résumé provisoire : ce que c'est, pour qui, et ce qui le rend intéressant.",
    },
    tags: ["Go", "API"],
  },
];
