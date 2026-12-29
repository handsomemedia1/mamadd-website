/**
 * Makes WebP copies of the site's own pictures in several sizes, and lists them in src/lib/imageSizes.json.
 * Run it again after adding a picture to public/menu, public/blog or public/images:  node scripts/make-webp.mjs
 * The originals stay, so old links and shared previews keep working.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [320, 640, 960];
const dirs = ["menu", "blog", "images/blog", "images/blog/elitech-case-study"];
const loose = ["food-bowls.png", "food-hero.png", "food-spread.png", "food-spread2.png", "food-spread3.png", "mama-cooking.png", "new-logo.png", "map-address.webp", "map-delivery.webp"];

const files = [
    ...loose,
    ...dirs.flatMap((dir) => fs.readdirSync(`public/${dir}`).filter((f) => /\.(png|jpe?g)$/.test(f)).map((f) => `${dir}/${f}`)),
];

const sizes = {};
let before = 0;
let after = 0;
for (const file of files) {
    const base = file.replace(/\.\w+$/, "");
    const input = fs.readFileSync(`public/${file}`);
    const { width, height } = await sharp(input).metadata();
    if (path.extname(file) !== ".webp") await sharp(input).webp({ quality: 80, effort: 5 }).toFile(`public/${base}.webp`);
    for (const w of WIDTHS.filter((w) => w < width)) {
        await sharp(input).resize(w).webp({ quality: 76, effort: 5 }).toFile(`public/${base}-${w}.webp`);
    }
    sizes[`/${base}`] = [width, height];
    before += input.length;
    after += fs.statSync(`public/${base}.webp`).size;
}
fs.writeFileSync("src/lib/imageSizes.json", JSON.stringify(sizes, null, 1) + "\n");
console.log(`${files.length} pictures: ${Math.round(before / 1024)} KB before, ${Math.round(after / 1024)} KB as WebP`);
