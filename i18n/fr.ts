import type { Dictionary } from "./en";

// Typed against the English dictionary: a missing or extra key fails the build.
export const fr: Dictionary = {
  meta: {
    title: "NioZ — Blog & Portfolio",
    description:
      "Articles, projets et notes de Noah (NioZ). Description provisoire : à remplacer dans i18n/fr.ts.",
  },
  nav: {
    home: "Accueil",
    blog: "Blog",
    projects: "Portfolio",
    about: "À propos",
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
    eyebrow: "Blog & portfolio",
    greeting: "Salut, moi c'est Noah, alias",
    mascotAlt: "Tux le manchot en sweat à capuche, souriant",
    tagline:
      "Accroche provisoire : une phrase sur ce que tu construis et ce dont tu parles. À modifier dans i18n/fr.ts.",
    ctaBlog: "Lire le blog",
    ctaProjects: "Voir mes projets",
    latestPosts: "Derniers articles",
    allPosts: "Tous les articles",
    featuredProjects: "Projets choisis",
    allProjects: "Portfolio complet",
  },
  blog: {
    title: "Blog",
    description: "Articles, notes et analyses approfondies.",
    empty: "Aucun article pour l'instant.",
    posts: "articles",
    minRead: "min de lecture",
    backToBlog: "Tous les articles",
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
    title: "Portfolio",
    description:
      "Ce que j'ai construit et ce sur quoi j'ai travaillé au fil des années. Intro provisoire : à modifier dans i18n/fr.ts.",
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
  about: {
    title: "À propos",
    description: "Qui je suis et comment me contacter.",
    intro:
      "Bio provisoire. Écris ici quelques phrases sur toi : ce que tu fais, ce qui compte pour toi, ce que tu apprends. À modifier dans i18n/fr.ts.",
    contact: "Me contacter",
    contactText:
      "Provisoire : indique comment te joindre et ce qui t'intéresse.",
    elsewhere: "Ailleurs",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
  notFound: {
    title: "Page introuvable",
    text: "La page que tu cherches n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};
