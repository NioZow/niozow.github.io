import type { Dictionary } from "./en";

// Typed against the English dictionary: a missing or extra key fails the build.
export const fr: Dictionary = {
  meta: {
    description:
      "Articles, projets et notes de Noah (NioZ). Description provisoire : à remplacer dans i18n/fr.ts.",
  },
  nav: {
    home: "Accueil",
    posts: "/posts",
    whoami: "/whoami",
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
    eyebrow: "Posts & portfolio",
    greeting: "Salut, moi c'est Noah, alias",
    mascotAlt: "Tux le manchot en sweat à capuche, souriant",
    tagline:
      "Accroche provisoire : une phrase sur ce que tu construis et ce dont tu parles. À modifier dans i18n/fr.ts.",
    ctaPosts: "Lire les posts",
    latestPosts: "Derniers posts",
    allPosts: "Tous les posts",
    whoami: "Qui suis-je",
    moreAboutMe: "Le whoami complet",
    featuredProjects: "Projets choisis",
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
    originalLanguage: "En anglais",
    untranslatedTitle: "Disponible en anglais uniquement",
    untranslatedNotice: "Cet article n'est pas encore traduit en français : tu lis la version originale, en anglais.",
    externalOn: "Sur",
  },
  projects: {
    timeline: "Parcours",
    featured: "Projets phares",
    present: "Aujourd'hui",
    yearsActive: "Années à construire",
    projectsShipped: "Projets",
    technologies: "Technologies",
    kinds: {
      work: "Travail",
      project: "Projet",
      education: "Formation",
      achievement: "Étape",
    },
    links: {
      live: "Site en ligne",
      source: "Code source",
    },
  },
  whoami: {
    title: "whoami",
    description: "Qui je suis, ce sur quoi j'ai travaillé, et comment me contacter.",
    setup: "Setup & centres d'intérêt",
    years: "ans",
    intro:
      "Bio provisoire. Écris ici quelques phrases sur toi : ce que tu fais, ce qui compte pour toi, ce que tu apprends. À modifier dans i18n/fr.ts.",
    contact: "Me contacter",
    contactText:
      "Provisoire : indique comment te joindre et ce qui t'intéresse.",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
};
