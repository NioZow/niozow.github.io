import type { Locale } from "@/i18n/config";

/** Text in both languages. */
export type Localized = Record<Locale, string>;

/**
 * One entry of the whoami timeline. It shows years newest first; entries that start
 * the same year keep the order they are written in below.
 */
export type TimelineEntry = {
  /** Start year. */
  start: number;
  /** End year, or `null` if ongoing. Omit for a single-year entry. */
  end?: number | null;
  title: Localized;
  /** Company, school or context. */
  place?: string;
  description: Localized;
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

export const timeline: TimelineEntry[] = [
  {
    start: 2026,
    title: {
      en: "Beyond ACLs: Windows privilege escalation paths in BloodHound",
      fr: "Au-delà des ACL : les chemins d'élévation de privilèges Windows dans BloodHound",
    },
    place: "Synacktiv",
    description: {
      en: "Published research on Windows privileges that bypass ACL checks, and on mapping the privilege escalation paths they open with BloodHound.",
      fr: "Publication d'une recherche sur les privilèges Windows qui contournent les vérifications d'ACL, et sur la cartographie des chemins d'élévation qu'ils ouvrent avec BloodHound.",
    },
  },
  {
    start: 2025,
    end: null,
    title: { en: "Cryptography and blockchain", fr: "Cryptographie et blockchain" },
    description: {
      en: "Learning cryptography and how blockchain technologies are built on it, alongside work.",
      fr: "Apprentissage de la cryptographie et de la façon dont les technologies blockchain reposent dessus, en parallèle du travail.",
    },
  },
  {
    start: 2024,
    end: null,
    title: { en: "Apprentice pentester", fr: "Pentesteur en alternance" },
    place: "Synacktiv",
    description: {
      en: "Penetration testing at Synacktiv since September 2024, as an apprentice for the three years of my engineering degree.",
      fr: "Tests d'intrusion chez Synacktiv depuis septembre 2024, en alternance pendant les trois ans de mon cycle ingénieur.",
    },
  },
  {
    start: 2024,
    end: null,
    title: {
      en: "Engineering degree in cybersecurity, apprenticeship",
      fr: "Cycle ingénieur en cybersécurité, en alternance",
    },
    description: {
      en: "Three-year engineering program, started right after finishing my preparatory cycle.",
      fr: "Formation d'ingénieur en trois ans, commencée juste après mon cycle préparatoire.",
    },
  },
  {
    start: 2024,
    title: { en: "Windows internals", fr: "Internes de Windows" },
    description: {
      en: "Read Windows Security Internals by James Forshaw and Evading EDR by Matt Hand, to understand the Windows security model and how EDRs observe the system.",
      fr: "Lecture de Windows Security Internals de James Forshaw et d'Evading EDR de Matt Hand, pour comprendre le modèle de sécurité de Windows et la façon dont les EDR observent le système.",
    },
  },
  {
    start: 2023,
    title: { en: "Malware development", fr: "Développement de malware" },
    description: {
      en: "Took the MalDev Academy course, then built my own tools to understand how they work: a C2, loaders, BOFs and a PIC template. The PIC template (imperium) and the BOFs (bof-collection) are on my GitHub.",
      fr: "Suivi du cours de MalDev Academy, puis écriture de mes propres outils pour comprendre leur fonctionnement : un C2, des loaders, des BOF et un template PIC. Le template PIC (imperium) et les BOF (bof-collection) sont sur mon GitHub.",
    },
  },
  {
    start: 2022,
    end: 2023,
    title: { en: "Active Directory", fr: "Active Directory" },
    description: {
      en: "Hack The Box Pro Labs Offshore, RastaLabs, Zephyr and APTLabs, then the CRTO from Zero-Point Security.",
      fr: "Les Pro Labs Hack The Box Offshore, RastaLabs, Zephyr et APTLabs, puis le CRTO de Zero-Point Security.",
    },
  },
  {
    start: 2021,
    title: { en: "CCNA", fr: "CCNA" },
    description: {
      en: "Where it started: networking, with the Cisco CCNA certification.",
      fr: "Le point de départ : les réseaux, avec la certification Cisco CCNA.",
    },
  },
  {
    start: 2021,
    end: 2022,
    title: { en: "Learning the basics", fr: "Apprendre les bases" },
    description: {
      en: "TryHackMe, Hack The Box, eLearnSecurity and TCM Security courses.",
      fr: "TryHackMe, Hack The Box, et des cours d'eLearnSecurity et de TCM Security.",
    },
  },
];

export const projects: Project[] = [
  {
    slug: "imperium",
    name: "imperium",
    year: 2023,
    summary: {
      en: "A template for writing position-independent code (PIC) in C, to build shellcode without hand-writing assembly.",
      fr: "Un template pour écrire du code indépendant de la position (PIC) en C, pour produire du shellcode sans écrire l'assembleur à la main.",
    },
    tags: ["C", "PIC", "Windows"],
    featured: true,
    links: { source: "https://github.com/niozow/imperium" },
  },
  {
    slug: "bof-collection",
    name: "bof-collection",
    year: 2023,
    summary: {
      en: "Beacon Object Files I wrote for C2 frameworks, mostly to learn how BOFs and the Windows APIs behind them work.",
      fr: "Des Beacon Object Files écrits pour des frameworks de C2, surtout pour apprendre comment fonctionnent les BOF et les API Windows derrière.",
    },
    tags: ["C", "BOF", "Windows"],
    featured: true,
    links: { source: "https://github.com/niozow/bof-collection" },
  },
];
