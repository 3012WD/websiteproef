import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import { join } from 'node:path';

const basis = new URL(process.env.PROEFSITE_URL || 'http://127.0.0.1:4321/');
const browser = await chromium.launch({ executablePath: process.env.PROEF_CHROME || undefined });
const uitvoer = process.env.PROEF_BEELDMAP;
const fouten = [];
try {
  const context = await browser.newContext({ locale: 'nl-BE', colorScheme: 'light' });
  const pagina = await context.newPage();
  pagina.on('pageerror', fout => fouten.push(fout.message));
  async function bezoek(route) {
    const antwoord = await pagina.goto(new URL(route, basis).href);
    assert.equal(antwoord?.status(), 200, route);
    await pagina.evaluate(() => document.fonts.ready);
    const gebroken = await pagina.locator('body img').evaluateAll(async beelden =>
      (await Promise.all(beelden.map(async beeld => {
        try { beeld.loading = 'eager'; await beeld.decode(); return null; }
        catch { return beeld.currentSrc; }
      }))).filter(Boolean));
    assert.deepEqual(gebroken, [], route);
  }
  if (uitvoer) await mkdir(uitvoer, { recursive: true });
  for (const [naam, width, height] of [['desktop',1440,950],['mobiel',390,844],['klein',320,740]]) {
    await pagina.setViewportSize({width,height});
    await bezoek('');
    assert.equal(await pagina.locator('main h1').innerText(),'3012WD');
    assert.equal(await pagina.locator('.verhalen .dorpskaart').count(),3);
    const geenOverloop = () => pagina.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
    assert.ok(await geenOverloop(), naam + ' horizontale overloop');
    if (width<600) {
      await pagina.getByRole('button',{name:'Menu',exact:true}).click();
      assert.ok(await pagina.locator('#hoofdmenu').getByRole('link',{name:'Inloggen'}).isVisible());
      await pagina.keyboard.press('Escape');
    }
    if (uitvoer && naam!=='klein') await pagina.screenshot({path:join(uitvoer,naam+'.png')});
    await pagina.getByRole('button',{name:'Grotere letters'}).click();
    await pagina.reload();
    assert.equal(await pagina.evaluate(()=>document.documentElement.style.fontSize),'115%');
    assert.ok(await geenOverloop(),naam+' overloop na vergroten');
    await pagina.getByRole('button',{name:'Kleinere letters'}).click();
  }
  await pagina.getByRole('button',{name:'Donker thema inschakelen'}).click();
  await bezoek('agenda/');
  assert.equal(await pagina.locator('html').getAttribute('data-thema'),'donker');
  await pagina.getByRole('button',{name:'Licht thema inschakelen'}).click();
  for(const route of ['beeldbronnen/','dorp/','dorp/3012wd/privacy/','dorp/activiteiten/buurtmoestuin/','lid-worden/','vrijwilliger/','vragen/','ondernemers/','verenigingen/','buurtportaal/','nieuwsbrief/','proef/']) await bezoek(route);
  assert.equal(await pagina.locator('.staal').count(),3);
  for(const stijl of ['vlak','aquarel','drukinkt']) {
    await bezoek('proef/'+stijl+'/');
    assert.ok((await pagina.locator('.panorama img').first().getAttribute('src')).endsWith('/'+stijl+'.webp'));
    await bezoek('proef/affiche/'+stijl+'/');
    await pagina.emulateMedia({media:'print'});
    assert.equal(await pagina.locator('nav').isVisible(),false);
    await pagina.emulateMedia({media:'screen'});
  }
  await pagina.setViewportSize({width:1200,height:800});
  await bezoek('');
  const vlak = await pagina.locator('[data-dorpsbeeld]').boundingBox();
  await pagina.mouse.move(vlak.x+vlak.width*.23,vlak.y+vlak.height*.4);
  assert.notEqual(await pagina.locator('.dorpszegel').evaluate(e=>e.style.transform),'');
  await pagina.emulateMedia({reducedMotion:'reduce'});
  await pagina.waitForFunction(()=>!document.querySelector('.dorpszegel').style.transform);
  await bezoek('beheer/?zandbak');
  await pagina.getByRole('button',{name:/demo starten|start demo|testrepository|test repository/i}).first().waitFor({timeout:30000});
  assert.deepEqual(fouten,[]);
  console.log('Desktop en mobiel, drie stijlen, kaartlogo, beweging, thema, lettergrootte, routes, affiche en CMS gecontroleerd.');
} finally {
  await browser.close();
}
