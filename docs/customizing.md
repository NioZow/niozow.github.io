# Customizing the site

## Where things live

```text
app/
  (root)/            "/" — picks a language and redirects to /en/ or /fr/
  [lang]/            every real page, once per language
    page.tsx           home: hero and latest posts
    posts/             post list and post pages (/en/posts/…)
    whoami/            bio, fastfetch, contact, interests, projects and timeline
    feed.xml/          RSS feed per language
  global-not-found.tsx 404 page (English only, like every error page)
  global-error.tsx, [lang]/error.tsx, [lang]/not-found.tsx  other error pages
  sitemap.ts, robots.ts
  globals.css        colors, prose (article) styles, code styles, animations
components/          header, footer, cards, timeline, table of contents…
components/mdx/      code block with copy button, callouts
components/error-screen.tsx  the look and text of every error page
content/
  posts/en, posts/fr posts (see writing.md)
  portfolio.ts       timeline and projects
  whoami.ts          shell prompt, `id` output, fastfetch card and interests
  external.ts        posts published on other sites
i18n/
  en.ts, fr.ts       all interface text
lib/
  site.ts            domain, name, social links
  posts.ts           finds posts, sorts them, hides drafts
  entries.ts         merges posts and external posts for post lists
assets/              original mascot image
scripts/images.mjs   makes the mascot's web sizes (`just images`)
flake.nix, nix/      Nix dev shell and build (see development.md)
justfile             every command (`just` lists them)
public/              files copied as-is to the site (images, old-URL redirects)
mdx-components.tsx   how markdown elements render
```

## Your text

- **Bio, tagline, page intros**: `i18n/en.ts` and `i18n/fr.ts`. The French file is typed against the English one, so a missing or misspelled key fails the build.
- **Name, domain, social links**: `lib/site.ts`. The footer, home and whoami page use these links.

## whoami and the terminal bits

`/whoami/` is the about page and the portfolio in one. It prints a few fake shell commands, all set in `content/whoami.ts`:

- `shell`: the `noah@nioz` in every prompt.
- `id`: the uid and groups `id` prints.
- `fastfetch`: the card's rows, your setup. A value is a plain string, or `{ en, fr }` when it needs translating. `Uptime` (years since your first timeline or project year) and `Packages` (post and project counts) are computed. The WM row is a **placeholder**.
- `interests`: the cards of the Interests section. Each has a lucide icon, a title, a description (blank lines split paragraphs) and optional tags. The descriptions are **placeholders**.

The commands shown next to section titles (`ls -t ~/posts`, `history`…) are the `command` props in `app/[lang]/page.tsx` and `app/[lang]/whoami/page.tsx`.

## Portfolio

Everything is in `content/portfolio.ts`. The entries there now are **placeholders**: replace them.

**Timeline** entries are grouped by start year, newest first:

```ts
{
  start: 2024,
  end: null,            // null = ongoing ("Present", pulsing dot); omit for a single year
  kind: 'work',         // 'work' | 'project' | 'education' | 'achievement'
  title: { en: 'Security researcher', fr: 'Chercheur en sécurité' },
  place: 'Company',     // optional
  description: { en: '…', fr: '…' },
  tags: ['Windows', 'C'],
}
```

**Projects** appear as cards on the whoami page, `featured: true` ones first:

```ts
{
  slug: 'runascs-pth',
  name: 'RunasCs pass-the-hash',
  year: 2024,
  summary: { en: '…', fr: '…' },
  tags: ['C#', 'Windows'],
  featured: true,
  links: { source: 'https://github.com/…', live: 'https://…' },  // both optional
}
```

The stats on the whoami page (years since your journey in infosec started, project count) are computed from this file.

## Colors

All colors are CSS variables at the top of `app/globals.css`: `:root` is the light theme, `.dark` the dark one. Components use them through Tailwind classes such as `bg-bg`, `text-fg-muted`, `border-border` and `text-accent`.

- `--accent` is for red text and links. Keep it at 4.5:1 contrast against `--bg`.
- `--accent-solid` is for red backgrounds behind white text.

The site is dark by default. To follow the visitor's system setting instead, set `defaultTheme="system"` and `enableSystem` in `components/providers.tsx`.

## Fonts

They are set in `lib/fonts.ts`. The font files come from npm packages (`@fontsource-variable/bricolage-grotesque` and `geist`), so the build never needs to reach Google Fonts and works offline.

- `font-display` is Bricolage Grotesque, used for titles and headings. It is a variable font, which is how the home page's "NioZ" changes shape under the pointer.
- `font-sans` is Geist, for body text.
- `font-mono` is Geist Mono, for code, dates and labels.

## Article typography

Everything about how posts look (sizes, spacing, lists, quotes, tables, code) is in the **Prose** and **Code** sections of `app/globals.css`, under `.prose`. Code themes are set in `next.config.ts` (`rehype-pretty-code` → `theme`). Any [Shiki theme](https://shiki.style/themes) works.

## Mascot and icons

The original is `assets/tux-hoody-happy.png`. After replacing it, regenerate the web versions and commit them:

```bash
just images
```

This writes these files to `public/assets/`:

- `tux-128.webp`: logo and avatar
- `tux-640.webp`: home hero
- `favicon-48.png`, `icon-512.png`, `apple-touch-icon.png`: browser icons
- `og.jpg`: the 1200×630 preview shown when a link is shared

The paths are listed in `lib/assets.ts`.

## Static-export rules

The site is plain files with no server, so some Next.js features are off limits:

- middleware/proxy, redirects, rewrites or headers in `next.config.ts`
- Server Actions, cookies, ISR, draft mode
- the default `next/image` optimizer (use `<img>`)
- `cacheComponents` / `partialPrefetching`

Every dynamic route needs `generateStaticParams()` and `export const dynamicParams = false`. Never put secrets in the code: everything ends up public.
