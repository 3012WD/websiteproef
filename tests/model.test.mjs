import test from 'node:test';
import assert from 'node:assert/strict';
import { schema, isZichtbaar } from '../src/lib/model.mjs';

const affiche = { type: 'affiche', activiteit: 'wandeling', bijschrift: 'Langs de Vaart', vanaf: '2027-03-27', totEnMet: '2027-03-28' };

test('De affiche is alleen zichtbaar binnen de gekozen dagen, inclusief de einddatum', () => {
  for (const [datum, verwacht] of Object.entries({ '2027-03-26': false, '2027-03-27': true, '2027-03-28': true, '2027-03-29': false })) {
    assert.equal(isZichtbaar(affiche, datum), verwacht);
  }
  assert.equal(isZichtbaar({ type: 'agenda' }, '2027-03-29'), true);
});

test('Een ongeldige einddatum of meer dan drie kaarten houdt de build tegen', () => {
  assert.equal(schema.start.safeParse({ blokken: [{ ...affiche, totEnMet: '2027-03-16' }] }).success, false);
  const kaart = { soort: 'dossier', pagina: 'oevers' };
  const artikels = { type: 'artikels', titel: 'Nieuws', rijen: [{ indeling: 'gelijk', kaarten: [kaart, kaart, kaart, kaart] }] };
  assert.equal(schema.start.safeParse({ blokken: [artikels] }).success, false);
});

test('De startpagina bewaart de opgegeven blokvolgorde en ondersteunt een affiche als eerste blok', () => {
  const blokken = [affiche, { type: 'beeldheader' }, { type: 'agenda' }];
  assert.deepEqual(schema.start.parse({ blokken }).blokken, blokken);
});

test('Bestaande dorpspagina’s passen bij uitgelichte kaarten en bij artikelrijen', () => {
  const kaart = { soort:'dorpspagina', pagina:'werkgroepen-wd-milieu-voedselbos', uitsnede:'breed' };
  const blokken = [{type:'uitgelicht',kaarten:[kaart]}, {type:'artikels',titel:'Uit het dorp',rijen:[{indeling:'gelijk',kaarten:[kaart]}]}];
  assert.deepEqual(schema.start.parse({blokken}).blokken,blokken);
});
