import { z } from 'zod';
import inventaris from '../data/migratie.json';
import { pad } from './paden';

const illustratie = z.object({
  bestand: z.string().regex(/^\/(?:media|illustraties)\/[a-z0-9-]+\.(?:png|webp|jpe?g|avif)$/),
  alt: z.string().trim().min(1),
});
const bronpagina = z.object({
  titel: z.string().trim().min(1),
  oudpad: z.string().regex(/^\/(?:[\p{Ll}0-9-]+\/)*[\p{Ll}0-9-]+$/u),
  inhoud: z.string(),
  beeld: illustratie.optional(),
  galerij: z.array(illustratie.extend({ bijschrift: z.string().optional() })).default([]),
});
const bestanden = import.meta.glob('../../redactie/dorp/*.json', { eager: true, import: 'default' });
export const dorpspaginas = inventaris.map(({ oudpad, bestand }) => {
  const pagina = bronpagina.parse(bestanden['../../redactie/dorp/' + bestand + '.json']);
  if (pagina.oudpad !== oudpad) throw new Error('Het historische pad is gewijzigd voor ' + bestand);
  return pagina;
});
export const deelgroepen = [
  { titel: 'Over 3012WD', pad: '/3012wd' },
  { titel: 'Activiteiten', pad: '/activiteiten' },
  { titel: 'In ons dorp', pad: '/in-ons-dorp' },
  { titel: 'Werkgroepen en dossiers', pad: '/werkgroepen' },
  { titel: 'Verkiezingen', pad: '/werkgroepen/verkiezingen-' },
];
export function dorpspad(oudpad: string) {
  return pad('dorp' + oudpad + '/');
}
export function groepVan(oudpad: string) {
  if (oudpad.startsWith('/werkgroepen/verkiezingen-')) return deelgroepen[4];
  return deelgroepen.find((groep) => oudpad === groep.pad || oudpad.startsWith(groep.pad + '/'))!;
}
