# nioz.fr: run `just` to list recipes.
# Uses bun as the package manager and script runner, and Next.js for dev/build.

set shell := ["bash", "-euo", "pipefail", "-c"]

port := "3000"

# List recipes
default:
    @just --list --unsorted

# Install dependencies from bun.lock
install:
    bun install --frozen-lockfile

# Start the dev server with drafts and live reload
dev: _deps
    bun run dev --port {{port}}

# Build the static site into out/
build: _deps
    bun run build

# Build, then serve out/ like GitHub Pages would
preview: build
    bunx serve out --listen {{port}}

# Lint with ESLint
lint: _deps
    bun run lint

# Generate route types and type-check
typecheck: _deps
    bunx next typegen
    bunx tsc --noEmit

# Everything CI runs: lint, type check, build
check: lint typecheck build

# Regenerate the mascot's web sizes from assets/tux-hoody-happy.png
images: _deps
    bun run images

# Create a post: just new-post my-slug [en|fr] "Title"
new-post slug lang="en" title="New post":
    #!/usr/bin/env bash
    set -euo pipefail
    file="content/posts/{{lang}}/{{slug}}.mdx"
    if [[ "{{lang}}" != "en" && "{{lang}}" != "fr" ]]; then echo "lang must be en or fr" >&2; exit 1; fi
    if [[ -e "$file" ]]; then echo "$file already exists" >&2; exit 1; fi
    mkdir -p "content/posts/{{lang}}" "public/assets/posts/{{slug}}"
    cat > "$file" <<MDX
    export const metadata = {
      title: '{{title}}',
      description: 'One-sentence summary.',
      date: '$(date +%F)',
      tags: [],
      draft: true,
    }

    Introduction.

    ## First section
    MDX
    sed -i 's/^    //' "$file"
    echo "Created $file (draft). Images go in public/assets/posts/{{slug}}/"

# Remove build output and caches
clean:
    rm -rf .next out result tsconfig.tsbuildinfo

# Build the site with Nix (result/ holds the static files)
nix-build:
    nix build -L

# Recompute nix/hashes.json for this system after changing dependencies
nix-hash:
    #!/usr/bin/env bash
    set -euo pipefail
    system=$(nix eval --impure --raw --expr builtins.currentSystem)
    bun -e "const f='nix/hashes.json',h=JSON.parse(await Bun.file(f).text());h['$system']='sha256-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=';await Bun.write(f,JSON.stringify(h,null,2)+'\n')"
    hash=$( (nix build .#node_modules 2>&1 || true) | sed -n "s/.*got: *//p" | tail -1)
    if [[ -z "$hash" ]]; then echo "could not compute the hash" >&2; exit 1; fi
    bun -e "const f='nix/hashes.json',h=JSON.parse(await Bun.file(f).text());h['$system']='$hash';await Bun.write(f,JSON.stringify(h,null,2)+'\n')"
    echo "$system: $hash"

_deps:
    @[ -d node_modules ] || bun install --frozen-lockfile
