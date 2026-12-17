/* Génère le dossier `dist/` publié sur Vercel (ou tout hébergeur statique).
   N'inclut que les fichiers réellement servis au public. */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");

const FILES = [
  "index.html",
  "LISEZMOI.txt",
  "robots.txt",
  "sitemap.xml",
  "9e919274bc764d35b11419f47d275350.txt",
  "google141fbb979bb399d9.html",
];
const DIRS = ["assets/css", "assets/img", "assets/js"];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of FILES) {
  const from = path.join(ROOT, file);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(DIST, file));
}

for (const dir of DIRS) {
  const from = path.join(ROOT, dir);
  if (!fs.existsSync(from)) continue;
  fs.cpSync(from, path.join(DIST, dir), { recursive: true });
}

const count = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).reduce((total, entry) => {
    const full = path.join(dir, entry.name);
    return total + (entry.isDirectory() ? count(full) : 1);
  }, 0);

console.log(`dist/ prêt — ${count(DIST)} fichiers.`);
