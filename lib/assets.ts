/**
 * The mascot (Tux in a hoodie). The original lives in assets/tux-hoody-happy.png;
 * `npm run images` writes these web sizes to public/assets/.
 */
export const MASCOT = {
  small: "/assets/tux-128.webp",
  large: "/assets/tux-640.webp",
  og: "/assets/og.jpg",
} as const;

export const ICONS = {
  icon: [
    { url: "/assets/favicon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
  apple: "/assets/apple-touch-icon.png",
};
