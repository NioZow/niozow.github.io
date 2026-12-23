{
  description = "nioz.fr: Noah's (NioZ) blog and portfolio, a static Next.js site";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});

      # Hash of node_modules per system (native packages differ by platform).
      # Refresh after changing dependencies with `just nix-hash`.
      hashes = builtins.fromJSON (builtins.readFile ./nix/hashes.json);
    in
    {
      packages = forAllSystems (
        pkgs:
        let
          inherit (pkgs) lib stdenv;
          system = stdenv.hostPlatform.system;
          version = (builtins.fromJSON (builtins.readFile ./package.json)).version;

          # Only what the build needs: no node_modules, .next, out, docs…
          src = lib.fileset.toSource {
            root = ./.;
            fileset = lib.fileset.unions [
              ./app
              ./assets
              ./components
              ./content
              ./i18n
              ./lib
              ./public
              ./bun.lock
              ./mdx-components.tsx
              ./next.config.ts
              ./package.json
              ./tsconfig.json
            ];
          };

          # Fixed-output derivation: the only step with network access.
          node_modules = stdenv.mkDerivation {
            pname = "nioz-blog-node-modules";
            inherit version src;
            nativeBuildInputs = [ pkgs.bun ];
            impureEnvVars = lib.fetchers.proxyImpureEnvVars;

            dontConfigure = true;
            buildPhase = ''
              runHook preBuild
              export HOME=$TMPDIR
              bun install --frozen-lockfile --ignore-scripts --no-progress
              runHook postBuild
            '';
            installPhase = ''
              runHook preInstall
              mkdir -p $out
              cp -R node_modules $out/
              runHook postInstall
            '';
            # Keep the output free of store references, as a fixed-output derivation requires.
            dontFixup = true;

            outputHashMode = "recursive";
            outputHashAlgo = "sha256";
            outputHash = hashes.${system} or lib.fakeHash;
          };

          site = stdenv.mkDerivation {
            pname = "nioz-blog";
            inherit version src;

            nativeBuildInputs = [
              pkgs.bun
              pkgs.nodejs_24
            ] ++ lib.optionals stdenv.hostPlatform.isLinux [ pkgs.autoPatchelfHook ];

            buildInputs = lib.optionals stdenv.hostPlatform.isLinux [ stdenv.cc.cc.lib ];
            autoPatchelfIgnoreMissingDeps = [ "libc.musl-*.so.1" ];

            env = {
              NEXT_TELEMETRY_DISABLED = "1";
              NODE_ENV = "production";
            };

            configurePhase = ''
              runHook preConfigure
              export HOME=$TMPDIR
              cp -R ${node_modules}/node_modules .
              chmod -R u+w node_modules
              patchShebangs node_modules
              ${lib.optionalString stdenv.hostPlatform.isLinux "autoPatchelf node_modules"}
              runHook postConfigure
            '';

            buildPhase = ''
              runHook preBuild
              bun run build
              runHook postBuild
            '';

            installPhase = ''
              runHook preInstall
              cp -R out $out
              runHook postInstall
            '';

            dontFixup = true;
            passthru = { inherit node_modules; };

            meta = {
              description = "Static export of nioz.fr, ready to serve";
              homepage = "https://nioz.fr";
            };
          };
        in
        {
          default = site;
          inherit site node_modules;
        }
      );

      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.bun
            pkgs.nodejs_24
            pkgs.just
          ];
          shellHook = ''
            export name="blog"
            export NEXT_TELEMETRY_DISABLED=1
          '';
        };
      });

      formatter = forAllSystems (pkgs: pkgs.nixfmt-rfc-style);
    };
}
