import type { Localized } from "@/content/portfolio";

/**
 * What the terminal bits of the site print: the shell prompt, `id`, and the
 * fastfetch card on the home and whoami pages. Edit freely.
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
 * The fastfetch card: favorite setup and topics of interest. `Uptime` and
 * `Packages` are computed and added by the component.
 */
export const fastfetch: FetchRow[] = [
  { key: "OS", value: "NixOS (flakes, of course)" },
  { key: "Kernel", value: "Linux" },
  { key: "WM", value: "Hyprland" },
  { key: "Shell", value: "zsh + starship" },
  { key: "Terminal", value: "Ghostty" },
  { key: "Editor", value: "Neovim" },
  {
    key: "Interests",
    value: {
      en: "Windows internals, Active Directory, offensive security",
      fr: "Internes de Windows, Active Directory, sécurité offensive",
    },
  },
];
