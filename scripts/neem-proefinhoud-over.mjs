import { join, resolve } from 'node:path';
import openbarePaginas from '../src/data/migratie.json' with { type: 'json' };
import { copyFile, mkdir, readdir, rm, stat } from 'node:fs/promises';

const bron = resolve(process.argv[2] || '.cms-inhoud');
if (bron === process.cwd()) throw new Error('Geef een afzonderlijke map met proefinhoud op.');

const inhoudsmappen = ['start', 'activiteiten', 'dossiers', 'werkgroepen', 'dorp', 'stukken', 'nieuwsbrieven'];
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
    const namen = await leesMap(pad, jsonnaam, ['dorp', 'stukken'].includes(map) ? 1_000_000 : 200_000);
    if (map !== 'dorp') return [pad, namen];
    const openbaar = openbarePaginas.map(item => item.bestand + '.json');
    if (!openbaar.every(naam => namen.includes(naam))) throw new Error('Er ontbreekt een vrijgegeven dorpspagina.');
    return [pad, openbaar];
  } catch (fout) {
    if (['stukken', 'nieuwsbrieven'].includes(map) && fout.code === 'ENOENT') return [pad, null];
    throw fout;
  }
}));
const media = await leesMap('public/media', medianaam, 8_000_000);
// Oudere inhoudscommits gebruiken de gebundelde privacytekst.
const privacypad = 'redactie/vaste-paginas/privacy.json';
const privacybron = await stat(join(bron, privacypad)).catch(fout => {
  if (fout.code !== 'ENOENT') throw fout;
});
if (privacybron && (!privacybron.isFile() || privacybron.size > 200_000)) {
  throw new Error('Ongeldig redactiebronbestand voor Privacy.');
}

for (const [map, bestanden] of bronnen) {
  if (!bestanden) continue;
  await rm(map, { recursive: true, force: true });
  await mkdir(map, { recursive: true });
  for (const naam of bestanden) await copyFile(join(bron, map, naam), join(map, naam));
}
if (privacybron) await copyFile(join(bron, privacypad), privacypad);
for (const naam of media) {
  if (['vaart-bellefroid.webp', 'vaart-bellefroid-mobiel.webp'].includes(naam)) continue;
  await copyFile(join(bron, 'public/media', naam), join('public/media', naam));
}
