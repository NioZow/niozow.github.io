# Documentation

The source of [nioz.fr](https://nioz.fr): Noah's (NioZ) blog and portfolio, in English and French.
It is a Next.js site exported as plain static files and hosted for free on GitHub Pages.

| Guide | Read it when you want to… |
|---|---|
| [Writing posts](writing.md) | write, translate or draft a post, and use code blocks, callouts, images and tables |
| [Customizing the site](customizing.md) | edit your bio, portfolio, links, colors, fonts or mascot, or find where something lives |
| [Development](development.md) | run, check and build the site with `just`, bun and Nix |
| [Deployment and domain](deployment.md) | publish the site, set up `nioz.fr` and `www.nioz.fr`, or fix a failed deploy |

## Quick start

```bash
nix develop          # optional: a shell with bun, Node.js and just
just install
just dev             # http://localhost:3000, with drafts and live reload
just check           # lint, type check and build, like CI
just preview         # serve the built site from out/
```

Pushing to `main` deploys automatically. See [Development](development.md) for every command.

## Stack

- **bun** (packages and scripts), **Node.js 24** (runs Next.js), **just**, **Nix** flake
- **Next.js 16** (App Router, `output: 'export'`), **React 19**, **TypeScript**
- **Tailwind CSS v4**, with design tokens as CSS variables in `app/globals.css`
- **MDX** posts via `@next/mdx`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`, and `rehype-pretty-code` + Shiki for code
- **Dark and light mode** with a tiny inline script in `<head>` (`lib/theme.ts`), dark by default and no flash on load
- **motion** for the nav pill and mascot tilt; other animations are pure CSS
- **lucide-react** and **react-icons** for icons
- Fonts: **Bricolage Grotesque** (headings), **Geist** (text), **Geist Mono** (code), self-hosted from npm packages
