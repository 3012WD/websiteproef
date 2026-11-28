import { readFileSync, readdirSync } from 'node:fs';
import { extname } from 'node:path';

export function getStaticPaths() {
  const inhoud = ['start', 'activiteiten', 'dossiers', 'werkgroepen']
    .flatMap((map) => readdirSync('redactie/' + map)
      .filter((naam) => /^[a-z0-9-]+\.json$/.test(naam))
      .map((naam) => 'redactie/' + map + '/' + naam));
  const media = readdirSync('public/media')
    .filter((naam) => /^[a-z0-9-]+\.webp$/.test(naam))
    .map((naam) => 'public/media/' + naam);
  const paden = [...inhoud, ...media];
  return [
    { params: { bestand: 'manifest.json' }, props: { manifest: paden } },
    ...paden.map((bestand) => ({ params: { bestand }, props: { bestand } })),
  ];
}

export function GET({ props }) {
  if (props.manifest) return Response.json({ files: props.manifest });
  return new Response(readFileSync(props.bestand), {
    headers: { 'content-type': extname(props.bestand) === '.json' ? 'application/json; charset=utf-8' : 'image/webp' },
  });
}
