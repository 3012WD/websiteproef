import { join, resolve } from 'node:path';
import { copyFile, mkdir, readdir, rm, stat } from 'node:fs/promises';

const bron = resolve(process.argv[2] || '.cms-inhoud');
if (bron === process.cwd()) throw new Error('Geef een afzonderlijke map met proefinhoud op.');

const inhoudsmappen = ['start', 'activiteiten', 'dossiers', 'werkgroepen', 'dorp', 'nieuwsbrieven'];
const jsonnaam = /^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/;
const medianaam = /^[a-zA-Z0-9_-]+\.(?:webp|avif|png|jpe?g|mp4|webm)$/;

async function leesMap(map, patroon, maxBytes) {
  const bestanden = await readdir(join(bron, map), { withFileTypes: true });
  for (const bestand of bestanden) {
    if (!bestand.isFile() || !patroon.test(bestand.name)) throw new Error('Onverwacht bestand in ' + map);
    const grens = map === 'public/media' && /\.(?:mp4|webm)$/.test(bestand.name) ? 24_000_000 : maxBytes;
    if ((await stat(join(bron, map, bestand.name))).size > grens) throw new Error('Bestand te groot in ' + map);
  }
  return bestanden.map((bestand) => bestand.name);
}

const bronnen = await Promise.all(inhoudsmappen.map(async (map) => {
  const pad = 'redactie/' + map;
  try {
    return [pad, await leesMap(pad, jsonnaam, map === 'dorp' ? 1_000_000 : 200_000)];
  } catch (fout) {
    if (['dorp', 'nieuwsbrieven'].includes(map) && fout.code === 'ENOENT') return [pad, null];
    throw fout;
  }
}));
const media = await leesMap('public/media', medianaam, 8_000_000);

for (const [map, bestanden] of bronnen) {
  if (!bestanden) continue;
  await rm(map, { recursive: true, force: true });
  await mkdir(map, { recursive: true });
  for (const naam of bestanden) await copyFile(join(bron, map, naam), join(map, naam));
}
for (const naam of media) {
  if (['vaart-bellefroid.webp', 'vaart-bellefroid-mobiel.webp'].includes(naam)) continue;
  await copyFile(join(bron, 'public/media', naam), join('public/media', naam));
}
