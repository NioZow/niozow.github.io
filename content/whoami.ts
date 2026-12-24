import type { LucideIcon } from "lucide-react";
import { Bug, Cpu, KeyRound, Network } from "lucide-react";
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

/** The interests section of the whoami page, one card each, in this order. */
export const interests: Interest[] = [
  {
    icon: Network,
    title: { en: "Active Directory", fr: "Active Directory" },
    description: {
      en: "Kerberos, delegation, ADCS, trusts, and the attack paths that connect them.",
      fr: "Kerberos, la délégation, ADCS, les relations d'approbation, et les chemins d'attaque qui les relient.",
    },
    tags: ["Kerberos", "NTLM", "ADCS", "BloodHound"],
  },
  {
    icon: Cpu,
    title: { en: "Windows internals", fr: "Internes de Windows" },
    description: {
      en: "How Windows decides who can do what: tokens, privileges, access checks. And how EDRs watch all of it.",
      fr: "Comment Windows décide qui peut faire quoi : jetons, privilèges, contrôles d'accès. Et comment les EDR surveillent tout ça.",
    },
    tags: ["NT API", "Tokens", "Privileges", "EDR"],
  },
  {
    icon: Bug,
    title: { en: "Malware development", fr: "Développement de malware" },
    description: {
      en: "Writing offensive tooling to understand how it works: C2s, loaders, BOFs, position-independent code.",
      fr: "Écrire des outils offensifs pour comprendre leur fonctionnement : C2, loaders, BOF, code indépendant de la position.",
    },
    tags: ["C", "BOF", "PIC", "C2"],
  },
  {
    icon: KeyRound,
    title: { en: "Cryptography and blockchain", fr: "Cryptographie et blockchain" },
    description: {
      en: "The maths behind cryptography, and the blockchain technologies built on it.",
      fr: "Les mathématiques derrière la cryptographie, et les technologies blockchain qui reposent dessus.",
    },
    tags: ["Cryptography", "Blockchain"],
  },
];
