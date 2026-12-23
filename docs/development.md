# Development

## Tools

| Tool | Used for |
|---|---|
| [bun](https://bun.sh) | Installing packages (`bun.lock`) and running scripts |
| [Node.js](https://nodejs.org) 24 | Running Next.js (`next dev`, `next build`) |
| [just](https://just.systems) | Short commands for everything below |
| [Nix](https://nixos.org) (optional) | A dev shell with all of the above, and a reproducible build |

With Nix, `nix develop` opens a shell with bun, Node.js 24 and just. Without Nix, install those three yourself.

bun is the only package manager. Don't use `npm install`: it would create a `package-lock.json` that disagrees with `bun.lock`.

## Commands

Run `just` to list them.

| Command | What it does |
|---|---|
| `just install` | Installs dependencies exactly as locked in `bun.lock` |
| `just dev` | Dev server on http://localhost:3000, with drafts and live reload (`just dev port=4000` to change the port) |
| `just build` | Static build into `out/` (drafts excluded) |
| `just preview` | Builds, then serves `out/` the way GitHub Pages will. Check this before pushing big changes |
| `just lint` | ESLint |
| `just typecheck` | Generates route types, then runs `tsc` |
| `just check` | Lint, type check and build: the same as CI |
| `just new-post <slug> [en\|fr] ["Title"]` | Creates a draft post from a template |
| `just images` | Regenerates the mascot's web sizes and icons from `assets/tux-hoody-happy.png` |
| `just clean` | Deletes `.next/`, `out/` and `result/` |
| `just nix-build` | `nix build`: the site, built in the Nix sandbox, in `result/` |
| `just nix-hash` | Updates `nix/hashes.json` after a dependency change (see below) |

Every command that needs dependencies installs them first if `node_modules/` is missing.

## Adding or updating a dependency

```bash
bun add some-package            # or: bun add -d some-package, bun update
just check
just nix-hash                   # only if you use Nix
```

Commit `package.json`, `bun.lock` and `nix/hashes.json` together.

## Nix

`flake.nix` provides:

- `devShells.default`: bun, Node.js 24 and just
- `packages.default`: the built static site (the same files as `out/`)
- `packages.node_modules`: the installed dependencies

`nix build` runs in two steps:

1. **Dependencies.** `bun install --frozen-lockfile` runs in a *fixed-output derivation*, the only step allowed network access. Nix checks the result against the hash in `nix/hashes.json`.
2. **Site.** `next build` runs fully offline. That's why the fonts come from npm packages instead of Google Fonts. On Linux, the prebuilt native binaries (Next.js SWC, Tailwind, Lightning CSS) are patched with `autoPatchelf` so they run on NixOS.

The dependency hash depends on the platform, because some packages ship native binaries per OS and CPU. `nix/hashes.json` currently has the `x86_64-linux` hash. To build on another system (an ARM or Intel Mac, or ARM Linux), run `just nix-hash` there once and commit the change.

If `nix build` fails with `hash mismatch in fixed-output derivation`, dependencies changed without a hash update: run `just nix-hash`.

The flake only sees files tracked by git. Run `git add` on new files before `nix build`.
