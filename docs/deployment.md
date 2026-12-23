# Deployment and domain

The site lives in the public repo [`niozow/niozow.github.io`](https://github.com/niozow/niozow.github.io). Every push to `main` runs `.github/workflows/deploy.yml`, which:

1. installs dependencies with `bun install --frozen-lockfile` (so `bun.lock` must be committed and up to date)
2. runs `bun run lint`, `bunx next typegen` and `bunx tsc --noEmit`
3. runs `bun run build` (Next.js on Node 24), which writes the static site to `out/`
4. uploads `out/` and publishes it to GitHub Pages

If any step fails, nothing is published and the previous version stays online. The run's log is in the repo's **Actions** tab. You can also start a deploy by hand from there (**Deploy to GitHub Pages → Run workflow**).

`niozow.github.io` is a *user site*, served from the domain root, so no `basePath` is needed.

## Addresses

| Address | Role |
|---|---|
| `https://nioz.fr` | Main address. Canonical URLs, feeds and the sitemap use it (`lib/site.ts`) |
| `https://www.nioz.fr` | GitHub redirects it to `nioz.fr` automatically |
| `https://niozow.github.io` | GitHub redirects it to `nioz.fr` once the custom domain is set |
| `https://blog.nioz.fr` | The old Jekyll blog. See [the old address](#the-old-blognioz-fr-address) |

## One-time GitHub setup

### 1. Publish from GitHub Actions

**Repo → Settings → Pages → Build and deployment → Source: GitHub Actions.**

This matters. The repo used to publish the `main` branch directly with Jekyll. Left that way, GitHub would try to build this Next.js source code as a Jekyll site.

### 2. Verify the domain

**Your profile (not the repo) → Settings → Pages → Add a domain → `nioz.fr`.**

GitHub shows a `TXT` record (`_github-pages-challenge-niozow.nioz.fr`). Add it at your DNS provider, wait a few minutes and click **Verify**. Verification stops anyone else from publishing a GitHub Pages site on your domain or its subdomains. Leave the TXT record in place.

### 3. Set the custom domain

**Repo → Settings → Pages → Custom domain → `nioz.fr` → Save.**

No `CNAME` file is needed in the repo: with Actions deploys, the domain is stored in the settings.

## DNS records

At your domain provider, for `nioz.fr`:

| Name | Type | Value |
|---|---|---|
| `@` (`nioz.fr`) | `A` | `185.199.108.153` |
| `@` | `A` | `185.199.109.153` |
| `@` | `A` | `185.199.110.153` |
| `@` | `A` | `185.199.111.153` |
| `@` | `AAAA` | `2606:50c0:8000::153` |
| `@` | `AAAA` | `2606:50c0:8001::153` |
| `@` | `AAAA` | `2606:50c0:8002::153` |
| `@` | `AAAA` | `2606:50c0:8003::153` |
| `www` | `CNAME` | `niozow.github.io.` |
| `_github-pages-challenge-niozow` | `TXT` | the value GitHub gave you in step 2 |

- Remove any other `A`, `AAAA` or `CNAME` records on `@` and `www` (parking pages, old hosts). They conflict with these.
- If the domain has `CAA` records, add one allowing `letsencrypt.org`. Without CAA records, nothing to do.
- Check propagation with `dig nioz.fr +short` and `dig www.nioz.fr +short`.

## HTTPS

GitHub requests a Let's Encrypt certificate once DNS points to it. This can take from a few minutes to 24 hours. Then tick **Repo → Settings → Pages → Enforce HTTPS**. GitHub renews the certificate on its own.

If the checkbox stays grey for more than a day, remove the custom domain, save, add it back, and save again. This retries the certificate request.

## The old `blog.nioz.fr` address

GitHub Pages serves a single custom domain per site, so after the switch `blog.nioz.fr` stops working, and old links to it would break. To keep them working:

1. At your DNS provider, replace the `blog` record with a **URL redirect / forwarding** rule `blog.nioz.fr/*` → `https://nioz.fr/*`, keeping the path. Most registrars offer this. Otherwise, delete the record.
2. The old post URL `/posts/new-way-to-perform-pass-the-hash-locally-on-windows/` still exists on the new site, as a small page in `public/posts/…` that forwards to `/en/posts/new-way-to-perform-pass-the-hash-locally-on-windows/`.

Old RSS subscribers (`/feed.xml`) need to resubscribe to `/en/feed.xml`: feed readers don't follow HTML redirects.

## Checking a deploy

After the workflow goes green:

- `https://nioz.fr` loads over HTTPS and sends you to `/en/` or `/fr/`
- `https://www.nioz.fr` redirects to `https://nioz.fr`
- `https://nioz.fr/en/feed.xml` and `https://nioz.fr/sitemap.xml` load
- `https://nioz.fr/anything-made-up` shows the custom 404 page
- sharing a post link in a chat shows the preview image

## If something breaks

| Symptom | Fix |
|---|---|
| Workflow fails at `bun install` | `bun.lock` is out of date. Run `bun install` and commit it |
| Fails at lint or `tsc` | Run `just check` locally; the error names the file |
| Fails at build with an MDX error | Usually a stray `{` or `<` in a post. See [MDX gotchas](writing.md#mdx-gotchas) |
| Fails: "generateStaticParams … empty" | A language has no published post. Keep at least one in `en/` and in `fr/` |
| Deploy step: "Pages not enabled" / 404 on the site | Step 1: Source must be **GitHub Actions** |
| Site shows the old Jekyll blog | Same: Source is still "Deploy from a branch" |
| "Domain does not resolve to the GitHub Pages server" | DNS not propagated or wrong records. Check with `dig` |
| Pages and CSS 404 under `niozow.github.io/something/` | Only happens without a custom domain on a project repo: set `basePath` in `next.config.ts` |

## Removing the site

If you ever delete the Pages site or the repo, also delete the DNS records above. Records left pointing at GitHub could let someone else claim the domain, although the domain verification from step 2 prevents that.
