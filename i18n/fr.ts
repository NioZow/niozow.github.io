import type { Dictionary } from "./en";

// Typed against the English dictionary: a missing or extra key fails the build.
export const fr: Dictionary = {
  meta: {
    description:
      "Noah (NioZ), pentesteur chez Synacktiv. Notes et articles sur Active Directory, les internes de Windows et l'outillage offensif.",
  },
  nav: {
    posts: "~/posts",
    whoami: "$ whoami",
    skipToContent: "Aller au contenu",
    mainNav: "Navigation principale",
  },
  theme: {
    toLight: "Passer au thème clair",
    toDark: "Passer au thème sombre",
  },
  language: {
    label: "Langue",
  },
  home: {
    eyebrow: "Bienvenue sur mon blog",
    greeting: "Salut, moi c'est Noah, alias",
    mascotAlt: "Tux le manchot en sweat à capuche, souriant",
    tagline:
      "Pentesteur chez Synacktiv. J'écris sur Active Directory, les internes de Windows, et les outils que je développe pour les comprendre.",
    ctaPosts: "Lire les posts",
    latestPosts: "Derniers posts",
    allPosts: "Tous les posts",
  },
  posts: {
    title: "Posts",
    description: "Articles, notes et analyses approfondies.",
    empty: "Aucun post pour l'instant.",
    minRead: "min de lecture",
    backToPosts: "Tous les posts",
    onThisPage: "Sur cette page",
    previous: "Précédent",
    next: "Suivant",
    readIn: "Lire cet article en anglais",
    publishedOn: "Publié le",
    rss: "Flux RSS",
    copy: "Copier le code",
    copied: "Copié",
    copyLink: "Copier le lien",
    linkCopied: "Lien copié",
    share: "Partager",
    sharePrompt: "Cet article t'a plu ? Partage-le.",
    originalLanguage: "En anglais",
    untranslatedTitle: "Disponible en anglais uniquement",
    untranslatedNotice: "Cet article n'est pas encore traduit en français : tu lis la version originale, en anglais.",
    externalOn: "Sur",
  },
  projects: {
    timeline: "Parcours",
    featured: "Projets phares",
    publicNote: "Ce sont mes projets publics ; la plupart de ce que je développe reste privé.",
    present: "Aujourd'hui",
    projectsShipped: "Projets",
    links: {
      live: "Site en ligne",
      source: "Code source",
    },
  },
  whoami: {
    title: "whoami",
    description: "Qui je suis, ce sur quoi j'ai travaillé, et comment me contacter.",
    setup: "Setup",
    interests: "Centres d'intérêt",
    years: "ans",
    aka: "alias",
    inInfosec: "Mon aventure en infosec",
    startedAt: "commencée à 16 ans",
    intro:
      "Je suis pentesteur chez Synacktiv, en alternance pendant mon cycle ingénieur en cybersécurité. Je passe la plupart de mon temps sur Active Directory et les internes de Windows, et j'écris mes propres outils pour comprendre comment les choses fonctionnent. En ce moment, j'apprends la cryptographie et la blockchain.",
    contact: "Me contacter",
    contactText:
      "Une question sur un article, une correction, ou simplement envie de parler sécurité ? Le plus simple est de m'écrire par e-mail.",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
};
