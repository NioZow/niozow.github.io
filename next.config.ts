import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Fully static site for GitHub Pages: everything is generated at build time into `out/`.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Two root layouts ((root) and [lang]) mean the 404 page needs its own document.
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Not needed: niozow.github.io is a user site served at the root (and at nioz.fr).
  // Only a project repo served at niozow.github.io/REPO would need:
  // basePath: '/REPO',
};

// With Turbopack, plugins are passed by name with serializable options.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-autolink-headings",
        {
          behavior: "wrap",
          properties: { className: ["heading-anchor"] },
        },
      ],
      [
        "rehype-pretty-code",
        {
          theme: { light: "github-light", dark: "github-dark-default" },
          keepBackground: false,
          defaultLang: { block: "plaintext", inline: "plaintext" },
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
