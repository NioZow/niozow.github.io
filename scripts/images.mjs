// Builds the web sizes of the mascot from the original in assets/.
// Run after changing assets/tux-hoody-happy.png:  npm run images
import sharp from "sharp";

const src = "assets/tux-hoody-happy.png";
const out = "public/assets";

await Promise.all([
  sharp(src).resize(640).webp({ quality: 82 }).toFile(`${out}/tux-640.webp`),
  sharp(src).resize(128).webp({ quality: 85 }).toFile(`${out}/tux-128.webp`),
  // Social preview, 1200x630, padded with the illustration's own background color.
  sharp(src)
    .resize(1200, 630, { fit: "contain", background: "#2f4445" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${out}/og.jpg`),
  sharp(src).resize(512).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(`${out}/icon-512.png`),
  sharp(src).resize(180).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(`${out}/apple-touch-icon.png`),
  sharp(src).resize(48).png({ compressionLevel: 9 }).toFile(`${out}/favicon-48.png`),
]);
console.log("Mascot images written to", out);
