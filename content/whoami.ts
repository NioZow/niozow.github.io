import type { Localized } from "@/content/portfolio";

/**
 * What the whoami page shows: the shell prompt, `id`, and the terminal with
 * fastfetch and `ls ~/interests`. Edit freely.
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

/** When it started: the first day in security. Uptime and years in the field count from here. */
export const startedOn = "2021-06-01";

/**
 * The fastfetch card. `Uptime` and
 * `Packages` are computed by the component and printed right after `Kernel`,
 * where fastfetch puts them.
 */
export const fastfetch: FetchRow[] = [
  { key: "OS", value: "NixOS" },
  { key: "Host", value: "Synacktiv" },
  { key: "Kernel", value: "Linux" },
  { key: "WM", value: "Hyprland" },
  { key: "Shell", value: "zsh + starship" },
  { key: "Terminal", value: "Ghostty" },
  { key: "Editor", value: "Neovim" },
  { key: "Languages", value: "C, Rust, Go, Python, TypeScript, Nix" },
  { key: "Web", value: "React, Next.js, Tailwind CSS" },
  { key: "Interests", value: { en: "Security, AI", fr: "Sécurité, IA" } },
  { key: "Location", value: "France" },
  { key: "Locale", value: "fr_FR, en_US" },
];

/**
 * What `ls ~/interests` prints: names only, sorted like ls sorts them. Give
 * `{ en, fr }` for a name that changes with the language.
 */
export const interests: (string | Localized)[] = [
  "active-directory",
  "windows-internals",
  { en: "malware-dev", fr: "dev-malware" },
  { en: "cryptography", fr: "cryptographie" },
  "blockchain",
];
