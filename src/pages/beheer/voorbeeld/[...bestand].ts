import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { extname } from 'node:path';
import dorpsindex from '../../../data/migratie.json';

export function getStaticPaths() {
  const inhoud = ['start', 'activiteiten', 'dossiers', 'werkgroepen', 'dorp', 'stukken', 'nieuwsbrieven'].filter(map => existsSync('redactie/' + map))
    .flatMap((map) => readdirSync('redactie/' + map)
      .filter((naam) => /^[a-z0-9-]+\.json$/.test(naam) && (map !== 'dorp' || dorpsindex.some(item => item.bestand + '.json' === naam)))
      .map((naam) => 'redactie/' + map + '/' + naam));
  const media = readdirSync('public/media')
    .filter((naam) => /^[a-zA-Z0-9_-]+\.(webp|avif|png|jpe?g|mp4|webm)$/.test(naam))
    .map((naam) => 'public/media/' + naam);
  const paden = [...inhoud, ...media];
  paden.push('redactie/vaste-paginas/privacy.json');
  return [
    { params: { bestand: 'manifest.json' }, props: { manifest: paden } },
    ...paden.map((bestand) => ({ params: { bestand }, props: { bestand } })),
  ];
}

export function GET({ props }) {
  if (props.manifest) return Response.json({ files: props.manifest });
  const typen = { '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.webm': 'video/webm' };
  return new Response(readFileSync(props.bestand), {
    headers: { 'content-type': typen[extname(props.bestand)] },
  });
}
