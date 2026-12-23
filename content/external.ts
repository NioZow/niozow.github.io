import type { Localized } from "@/content/portfolio";

/**
 * Posts published elsewhere. They are listed with the blog's own posts, and
 * clicking one goes straight to the original article.
 */
export type ExternalPost = {
  /** Unique id, used as a React key. */
  id: string;
  /** `YYYY-MM-DD` */
  date: string;
  /** Where it is published, shown under the description: "On <publisher>". */
  publisher: string;
  /** Optional emoji shown after the publisher's name. */
  emoji?: string;
  title: Localized;
  description: Localized;
  /** The article in each language (use the same URL twice if there is only one). */
  url: Localized;
  tags?: string[];
};

export const externalPosts: ExternalPost[] = [
  {
    id: "synacktiv-beyond-acls",
    date: "2026-02-02",
    publisher: "Synacktiv",
    emoji: "🥷🏼⛩️",
    title: {
      en: "Beyond ACLs: Mapping Windows Privilege Escalation Paths with BloodHound",
      fr: "Au-delà des ACL : Cartographier les chemins d'élévation de privilèges Windows avec BloodHound",
    },
    description: {
      en: "Windows privileges are special rights that grant processes the ability to perform sensitive operations. Some of them bypass standard ACL checks, which has significant security implications.",
      fr: "Les privilèges Windows sont des droits spéciaux qui accordent aux processus la capacité d’effectuer des opérations sensibles. Certains privilèges permettent de contourner les vérifications standards des listes de contrôle d’accès (ACL), ce qui peut avoir des implications importantes en matière de sécurité.",
    },
    url: {
      en: "https://www.synacktiv.com/en/publications/beyond-acls-mapping-windows-privilege-escalation-paths-with-bloodhound",
      fr: "https://www.synacktiv.com/publications/au-dela-des-acl-cartographier-les-chemins-delevation-de-privileges-windows-avec",
    },
    tags: ["windows", "privileges", "bloodhound", "pentest"],
  },
];
