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
  /** A link shown under the description, to a page of this site (a path without the language). */
  link?: { path: string; label: Localized };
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
      en: "Published research on Windows privileges that bypass ACL checks, and on mapping the escalation paths they open in BloodHound.",
      fr: "J'ai publié une recherche sur les privilèges Windows qui permettent de contourner les vérifications d'ACL, et sur la façon de cartographier dans BloodHound les chemins d'élévation qu'ils ouvrent.",
    },
  },
  {
    start: 2025,
    end: null,
    title: {
      en: "Cryptography and blockchain",
      fr: "Cryptographie et blockchain",
    },
    description: {
      en: "Studying cryptography and the blockchain technologies built on it, alongside my work as a pentester.",
      fr: "Je m'intéresse de près à la cryptographie et aux blockchains construites dessus, en parallèle du pentest.",
    },
  },
  {
    start: 2024,
    end: null,
    title: {
      en: "Apprentice pentester",
      fr: "Pentesteur en alternance",
    },
    place: "Synacktiv",
    description: {
      en: "Joined Synacktiv in September 2024, right after my preparatory classes. I spend most of my time on penetration tests for clients, and I also do research from time to time, some of which ends up on this blog.",
      fr: "Je suis arrivé chez Synacktiv en septembre 2024, juste après ma prépa. Je passe la plupart de mon temps à faire des pentests pour des clients, et je fais aussi de la recherche de temps en temps. Une partie finit sur ce blog !",
    },
    link: { path: "posts", label: { en: "Read the posts", fr: "Lire les articles" } },
  },
  {
    start: 2024,
    title: {
      en: "Windows internals",
      fr: "Windows internals",
    },
    description: {
      en: "Studied the Windows security model and how EDRs monitor the system, by reading James Forshaw's Windows Security Internals and Matt Hand's Evading EDR.",
      fr: "Je me suis plongé dans le modèle de sécurité de Windows et dans la façon dont les EDR surveillent le système, avec Windows Security Internals de James Forshaw et Evading EDR de Matt Hand.",
    },
  },
  {
    start: 2023,
    title: {
      en: "Malware development",
      fr: "Développement de malwares",
    },
    description: {
      en: "Took the MalDev Academy course, then wrote my own tools to see how they work from the inside: a command-and-control (C2) framework, loaders, Beacon Object Files (BOFs) and a template for position-independent code. The last two are public on GitHub.",
      fr: "J'ai suivi le cours de MalDev Academy, puis j'ai codé mes propres outils pour voir comment tout ça marche de l'intérieur : un C2, des loaders, des Beacon Object Files (BOF) et un template de code indépendant de la position (PIC). Les deux derniers sont publics sur GitHub.",
    },
  },
  {
    start: 2022,
    end: 2023,
    title: {
      en: "Active Directory",
      fr: "Active Directory",
    },
    description: {
      en: "Completed four Hack The Box Pro Labs (Offshore, RastaLabs, Zephyr and APTLabs), each a full corporate network to compromise from start to finish. Then earned the Certified Red Team Operator certification from Zero-Point Security.",
      fr: "J'ai terminé quatre Pro Labs de Hack The Box (Offshore, RastaLabs, Zephyr et APTLabs), chacun simulant un réseau d'entreprise complet à compromettre de A à Z. J'ai ensuite obtenu la certification Certified Red Team Operator de Zero-Point Security.",
    },
  },
  {
    start: 2021,
    end: 2022,
    title: {
      en: "Building the foundations",
      fr: "Les bases",
    },
    description: {
      en: "Learned the fundamentals of offensive security on TryHackMe and Hack The Box, alongside courses from eLearnSecurity and TCM Security.",
      fr: "J'ai appris les fondamentaux de la sécu offensive sur TryHackMe et Hack The Box, avec en plus des cours d'eLearnSecurity et de TCM Security.",
    },
  },
  {
    start: 2021,
    title: {
      en: "Cisco CCNA",
      fr: "Cisco CCNA",
    },
    description: {
      en: "Where it all started: learning networking and earning the Cisco Certified Network Associate (CCNA) certification.",
      fr: "Là où tout a commencé : j'ai appris le réseau et passé la certification Cisco Certified Network Associate (CCNA).",
    },
  },
];

export const projects: Project[] = [
  {
    slug: "thehackerlibrary",
    name: "thehackerlibrary",
    year: 2024,
    summary: {
      en: "I was reading a lot of blog posts and wanted one place to keep them all, so I built a library that indexes them and tracks what I've read.",
      fr: "Je lisais énormément d'articles de blog et je voulais un endroit pour tous les garder. J'ai donc fait une bibliothèque qui les indexe et garde une trace de ce que j'ai lu.",
    },
    tags: ["TypeScript", "Next.js", "Prisma"],
    featured: true,
    links: { live: "https://thehackerlibrary.nioz.fr", source: "https://github.com/niozow/thehackerlibrary" },
  },
  {
    slug: "imperium",
    name: "imperium",
    year: 2023,
    summary: {
      en: "A template for writing position-independent code (PIC) in C, to build shellcode without hand-writing assembly.",
      fr: "Un template pour écrire du code indépendant de la position (PIC) en C, et produire du shellcode sans écrire une seule ligne d'assembleur.",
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
      fr: "Des Beacon Object Files que j'ai écrits pour des C2, surtout pour comprendre comment marchent les BOF et les API Windows qu'ils utilisent.",
    },
    tags: ["C", "BOF", "Windows"],
    featured: true,
    links: { source: "https://github.com/niozow/bof-collection" },
  },
];
