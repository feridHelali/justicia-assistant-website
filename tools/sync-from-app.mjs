// Copie le guide de l'utilisateur et ses captures depuis le dépôt de l'application (dossier frère, PRIVÉ).
// À lancer en local après chaque nouvelle version : `npm run sync` (Render ne voit pas l'autre dépôt).
//   ../JusticiaAssistant/docs/user-guide/ar/*.md      → src/content/guide/*.md  (liens réécrits)
//   ../JusticiaAssistant/docs/user-guide/ar/images/*  → public/guide/images/*.webp  et  src/assets/shots/*.png
// Les captures viennent de tools/user-guide/capture-screenshots.ps1 (base FICTIVE, dossier de données neutre).
import { readdir, readFile, writeFile, mkdir, rm, copyFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { userInfo } from 'node:os';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(root, process.argv[2] ?? '../JusticiaAssistant');
const src = join(app, 'docs/user-guide/ar');
const guideOut = join(root, 'src/content/guide');
const imgOut = join(root, 'public/guide/images');
const shotsOut = join(root, 'src/assets/shots');

// Garde-fou : ces chaînes ne doivent JAMAIS apparaître dans ce qui est publié. Le nom d'utilisateur Windows est
// lu à l'exécution, pour ne jamais l'écrire dans ce dépôt public.
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const forbidden = [/C:\\Users\\(?!Public)/i, /AppData/i, new RegExp(escapeRe(userInfo().username), 'i')];

for (const d of [guideOut, imgOut, shotsOut]) { await rm(d, { recursive: true, force: true }); await mkdir(d, { recursive: true }); }

const pages = (await readdir(src)).filter((f) => f.endsWith('.md')).sort();
for (const file of pages) {
  let md = await readFile(join(src, file), 'utf8');
  for (const re of forbidden) if (re.test(md)) throw new Error(`${file} contient une donnée interdite (${re})`);
  const slug = file.replace(/\.md$/, '');
  const title = (md.match(/^#\s+(.+)$/m) ?? [, slug])[1].trim();
  md = md
    .replace(/\]\((\d\d-[\w-]+)\.md(#[^)]*)?\)/g, (_, s, h = '') => `](/guide/${s === '00-index' ? '' : s + '/'}${h})`)
    .replace(/\]\(images\/([\w-]+)\.png\)/g, '](/guide/images/$1.webp)');
  await writeFile(join(guideOut, file), `---\ntitle: ${JSON.stringify(title)}\nslug: ${JSON.stringify(slug)}\n---\n\n${md}`, 'utf8');
}

const images = (await readdir(join(src, 'images'))).filter((f) => f.endsWith('.png'));
for (const img of images) {
  const from = join(src, 'images', img);
  await sharp(from).webp({ quality: 82 }).toFile(join(imgOut, img.replace(/\.png$/, '.webp')));
  await copyFile(from, join(shotsOut, img));
}
console.log(`Guide : ${pages.length} pages, ${images.length} images (→ webp). Vérifiez visuellement l'écran 07-database.`);
