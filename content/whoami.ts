import type { LucideIcon } from "lucide-react";
import { Crosshair, Cpu, Network } from "lucide-react";
import type { Localized } from "@/content/portfolio";

/**
 * What the whoami page shows: the shell prompt, `id`, the fastfetch card and
 * the interests section. Edit freely.
 */

export const shell = {
  user: "noah",
  host: "nioz.fr",
};

/** `id` output. Only the groups are shown as a list; uid and gid come first. */
export const id = {
  uid: 1000,
  groups: [
    { gid: 1000, name: "noah" },
    { gid: 10, name: "wheel" },
    { gid: 1337, name: "pentest" },
    { gid: 31337, name: "ninjas" },
  ],
};

export type FetchRow = {
  /** fastfetch's key, such as OS or WM. Kept in English in both languages, like the real tool. */
  key: string;
  value: string | Localized;
};

/**
 * The fastfetch card: your setup. Interests have their own section, below. `Uptime` and
 * `Packages` are computed and added by the component.
 */
export const fastfetch: FetchRow[] = [
  { key: "OS", value: "NixOS" },
  { key: "Kernel", value: "Linux" },
  { key: "WM", value: "Hyprland" },
  { key: "Shell", value: "zsh + starship" },
  { key: "Terminal", value: "Ghostty" },
  { key: "Editor", value: "Neovim" },
];

export type Interest = {
  /** Any icon from lucide-react (https://lucide.dev/icons). */
  icon: LucideIcon;
  title: Localized;
  /** A paragraph or two. Separate paragraphs with a blank line ("\n\n"). */
  description: Localized;
  /** Short keywords, shown in mono under the text. Kept as-is in both languages. */
  tags?: string[];
};

/**
 * The interests section of the whoami page, one card each, in this order.
 * The descriptions are placeholders: replace them with your own words.
 */
export const interests: Interest[] = [
  {
    icon: Cpu,
    title: { en: "Windows internals", fr: "Internes de Windows" },
    description: {
      en: "Placeholder: what draws you to Windows internals, what you dig into (tokens, logon sessions, LSASS, the kernel…) and what you have found along the way.",
      fr: "Provisoire : ce qui t'attire dans les internes de Windows, ce que tu creuses (jetons, sessions de logon, LSASS, le noyau…) et ce que tu y as trouvé.",
    },
    tags: ["Win32", "NT API", "LSASS", "Tokens"],
  },
  {
    icon: Network,
    title: { en: "Active Directory", fr: "Active Directory" },
    description: {
      en: "Placeholder: the parts of AD you like to attack or study (Kerberos, delegation, ADCS, trusts…) and why.",
      fr: "Provisoire : les parties d'AD que tu aimes attaquer ou étudier (Kerberos, délégation, ADCS, relations d'approbation…) et pourquoi.",
    },
    tags: ["Kerberos", "NTLM", "ADCS", "Delegation"],
  },
  {
    icon: Crosshair,
    title: { en: "Offensive security", fr: "Sécurité offensive" },
    description: {
      en: "Placeholder: pentest, red team, tooling, research… say what you do and what you are learning right now.",
      fr: "Provisoire : pentest, red team, outillage, recherche… dis ce que tu fais et ce que tu apprends en ce moment.",
    },
    tags: ["Pentest", "Red team", "Tooling"],
  },
];
