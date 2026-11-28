import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.PROEFSITE_URL || 'http://127.0.0.1:4321/';
const browser = await chromium.launch({
  executablePath: process.env.PROEF_CHROME || undefined,
  headless: true,
});
try {
  const context = await browser.newContext({ locale: 'nl-BE', viewport: { width: 1365, height: 900 } });
  const pagina = await context.newPage();
  const fouten = [];
  pagina.on('pageerror', (fout) => fouten.push(fout.message));
  const basis = new URL(url);
  for (const route of ['', 'proef/compact/', 'activiteiten/wandeling-langs-de-vaart/', 'dossiers/oevers-van-bellefroid/', 'werkgroepen/wd-sociaal/', 'proef/affiche/', 'nieuwsbrief/']) {
    const response = await pagina.goto(new URL(route, basis).href);
    assert.equal(response.status(), 200, route);
    const gebroken = await pagina.locator('img').evaluateAll((beelden) => Promise.all(beelden.map(async (beeld) => {
      try { beeld.loading = 'eager'; await beeld.decode(); return null; } catch { return beeld.currentSrc; }
    })));
    assert.deepEqual(gebroken.filter(Boolean), [], route);
  }

  const vergelijk = async (afmetingen) => {
    await pagina.setViewportSize(afmetingen);
    await pagina.goto(basis.href);
    const agenda = pagina.getByRole('heading', { name: 'Agenda', exact: true });
    const dossiers = pagina.getByRole('heading', { name: 'Dorpsdossiers', exact: true });
    const [a, d] = await Promise.all([agenda.boundingBox(), dossiers.boundingBox()]);
    if (afmetingen.width > 700) {
      assert.equal(Math.round(a.y), Math.round(d.y));
      const kolommen = await pagina.locator('.agendaraster section').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().width));
      assert.ok(Math.abs(kolommen[0] - kolommen[1]) < 1);
    } else {
      assert.ok(a.y < d.y);
    }
    assert.ok(await pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const breed = await pagina.locator('.dorpsbeeld').boundingBox();
    await pagina.goto(new URL('proef/compact/', basis).href);
    const klein = await pagina.locator('.dorpsbeeld').boundingBox();
    assert.ok(breed.height > klein.height);
  };
  await vergelijk({ width: 1365, height: 900 });
  await vergelijk({ width: 390, height: 844 });
  await pagina.goto(new URL('proef/affiche/', basis).href);
  await pagina.emulateMedia({ media: 'print' });
  assert.equal(await pagina.locator('#afdrukken').isVisible(), false);
  const blad = await pagina.locator('.blad').boundingBox();
  assert.ok(Math.abs(blad.width - 794) < 2 && Math.abs(blad.height - 1123) < 2);
  await pagina.emulateMedia({ media: 'screen' });
  await pagina.goto(new URL('beheer/', basis).href);
  await pagina.getByRole('button', { name: /lokale repository|local repository|testrepository|test repository|demo starten|start demo/i }).first().waitFor({ timeout: 25000 });
  assert.equal(await pagina.locator('#cms-fout').isVisible(), false);
  assert.deepEqual(fouten, []);
  console.log('Routes, afbeeldingen, headervergelijking, mobiele agenda, afdrukformaat en Sveltia gecontroleerd.');
} finally {
  await browser.close();
}
