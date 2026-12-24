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
      fr: "Publication d'une recherche sur les privilèges Windows qui contournent les vérifications d'ACL, et sur la cartographie des chemins d'élévation qu'ils ouvrent dans BloodHound.",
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
      fr: "J'étudie la cryptographie et les technologies blockchain qui reposent dessus, en parallèle de mon travail de pentesteur.",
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
      fr: "Arrivé chez Synacktiv en septembre 2024, juste après mon cycle préparatoire. Je consacre l'essentiel de mon temps aux tests d'intrusion pour des clients, et je fais aussi de la recherche de temps en temps, dont une partie est publiée sur ce blog.",
    },
    link: { path: "posts", label: { en: "Read the posts", fr: "Lire les articles" } },
  },
  {
    start: 2024,
    title: {
      en: "Windows internals",
      fr: "Fonctionnement interne de Windows",
    },
    description: {
      en: "Studied the Windows security model and how EDRs monitor the system, by reading James Forshaw's Windows Security Internals and Matt Hand's Evading EDR.",
      fr: "Étude du modèle de sécurité de Windows et de la façon dont les EDR surveillent le système, à travers les livres Windows Security Internals de James Forshaw et Evading EDR de Matt Hand.",
    },
  },
  {
    start: 2023,
    title: {
      en: "Malware development",
      fr: "Développement de malware",
    },
    description: {
      en: "Took the MalDev Academy course, then wrote my own tools to see how they work from the inside: a command-and-control (C2) framework, loaders, Beacon Object Files (BOFs) and a template for position-independent code. The last two are public on GitHub.",
      fr: "Suivi du cours de MalDev Academy, puis écriture de mes propres outils pour voir comment ils fonctionnent de l'intérieur : un framework de command and control (C2), des loaders, des Beacon Object Files et un template de code indépendant de la position. Les deux derniers sont publics sur GitHub.",
    },
  },
  {
    start: 2022,
    end: 2023,
    title: {
      en: "Active Directory and red teaming",
      fr: "Active Directory et red team",
    },
    description: {
      en: "Completed four Hack The Box Pro Labs (Offshore, RastaLabs, Zephyr and APTLabs), each a full corporate network to compromise from start to finish. Then earned the Certified Red Team Operator certification from Zero-Point Security.",
      fr: "Réalisation de quatre Pro Labs Hack The Box (Offshore, RastaLabs, Zephyr et APTLabs), chacun un réseau d'entreprise complet à compromettre de bout en bout, puis obtention de la certification Certified Red Team Operator de Zero-Point Security.",
    },
  },
  {
    start: 2021,
    end: 2022,
    title: {
      en: "Building the foundations",
      fr: "Construire les bases",
    },
    description: {
      en: "Learned the fundamentals of offensive security on TryHackMe and Hack The Box, alongside courses from eLearnSecurity and TCM Security.",
      fr: "Apprentissage des fondamentaux de la sécurité offensive sur TryHackMe et Hack The Box, en parallèle de cours d'eLearnSecurity et de TCM Security.",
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
      fr: "Le point de départ : l'apprentissage des réseaux et la certification Cisco Certified Network Associate (CCNA).",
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
      fr: "Un template pour écrire du code indépendant de la position (PIC) en C, pour produire du shellcode sans écrire d'assembleur à la main.",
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
      fr: "Des Beacon Object Files écrits pour des frameworks de C2, surtout pour apprendre comment fonctionnent les BOF et les API Windows sur lesquelles ils reposent.",
    },
    tags: ["C", "BOF", "Windows"],
    featured: true,
    links: { source: "https://github.com/niozow/bof-collection" },
  },
];
