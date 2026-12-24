import type { Dictionary } from "./en";

// Typed against the English dictionary: a missing or extra key fails the build.
export const fr: Dictionary = {
  meta: {
    description:
      "Noah (NioZ), pentesteur chez Synacktiv. Des notes et des articles sur la cybersécurité.",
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
    greeting: "Salut, moi c'est",
    mascotAlt: "Tux le manchot en sweat à capuche, tout sourire",
    tagline:
      "Pentesteur chez Synacktiv. J'écris sur la cybersécu et sur les outils que je code pour mieux la comprendre.",
    ctaPosts: "Lire les articles",
    latestPosts: "Derniers articles",
    allPosts: "Tous les articles",
  },
  posts: {
    title: "Articles",
    description: "Des articles, des notes et quelques deep dives.",
    empty: "Aucun article pour l'instant.",
    minRead: "min de lecture",
    backToPosts: "Tous les articles",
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
    sharePrompt: "Cet article t'a plu ? N'hésite pas à le partager !",
    originalLanguage: "En anglais",
    untranslatedTitle: "Seulement en anglais pour l'instant",
    untranslatedNotice: "Cet article n'a pas encore été traduit, tu lis donc la version originale en anglais.",
    externalOn: "Sur",
  },
  projects: {
    timeline: "Parcours",
    featured: "Quelques projets",
    publicNote: "Ce ne sont que mes projets publics : la plupart de ce que je code reste privé.",
    present: "Aujourd'hui",
    projectsShipped: "Projets",
    links: {
      live: "Site en ligne",
      source: "Code source",
    },
  },
  whoami: {
    title: "whoami",
    description: "Qui je suis, ce sur quoi j'ai bossé et comment me contacter.",
    setup: "Setup",
    interests: "Centres d'intérêt",
    years: "ans",
    inInfosec: "Dans l'infosec",
    startedAt: "j'ai commencé à 16 ans",
    intro:
      "Je suis pentesteur chez Synacktiv, en alternance à côté de mon école d'ingé en cybersécu. Je passe mon temps sur de la sécu offensive, et je code mes propres outils pour comprendre comment les choses marchent vraiment. En ce moment, je me concentre sur la cryptographie et la blockchain.",
    contact: "Me contacter",
    contactText:
      "Une question sur un article, une erreur à signaler, ou juste envie de parler sécu ? Le mieux, c'est de m'envoyer un mail.",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
};
