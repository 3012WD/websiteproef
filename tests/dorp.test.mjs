import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { maakDorpsweergave } from '../src/lib/dorp-markdown.mjs';

const leesJson = (pad) => JSON.parse(readFileSync(new URL(pad, import.meta.url), 'utf8'));
const matrix = leesJson('../src/data/migratie.json');
const bronpaginas = matrix.map((item) => leesJson('../redactie/dorp/' + item.bestand + '.json'));

test('alle 57 bronpaden zijn uniek, bewerkbaar en intern bereikbaar', () => {
  const paden = new Set(bronpaginas.map((pagina) => pagina.oudpad));
  assert.equal(matrix.length, 57);
  assert.equal(paden.size, matrix.length);
  for (const [index, pagina] of bronpaginas.entries()) {
    assert.equal(pagina.oudpad, matrix[index].oudpad);
    assert.ok(pagina.titel.length > 0);
    assert.ok(pagina.inhoud.length || matrix[index].insluitingen, pagina.oudpad);
    for (const link of pagina.inhoud.matchAll(/\]\(\/dorp(\/[^)\s]+?)\/\)/g)) {
      assert.ok(paden.has(decodeURI(link[1])), pagina.oudpad + ' verwijst naar ' + link[1]);
    }
  }
});

test('de migratie publiceert alleen het verenigingsadres en vrijgegeven bestandsverwijzingen', () => {
  for (const pagina of bronpaginas) {
    const adressen = pagina.inhoud.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi) || [];
    assert.ok(adressen.every((mail) => mail.toLowerCase() === '3012wd@gmail.com'), pagina.oudpad);
    assert.doesNotMatch(pagina.inhoud, /(?:drive|docs|photos)\.google\.com|photos\.app\.goo\.gl|resourcekey=|lh\d[^/]*\.googleusercontent\.com/i);
  }
});

test('de weergave behoudt de projectbasis en behandelt ingevoerde HTML als tekst', () => {
  const toon = maakDorpsweergave('/websiteproef/');
  const html = toon('[Voedselbos](/dorp/werkgroepen/wd-milieu/voedselbos/)\n\n<aside>tekst</aside>');
  assert.ok(html.includes('href="/websiteproef/dorp/werkgroepen/wd-milieu/voedselbos/"'));
  assert.ok(html.includes('&lt;aside&gt;tekst&lt;/aside&gt;'));
  assert.ok(!toon('[Verwijzing](about:blank)').includes('href='));
});
