import test from 'node:test';
import assert from 'node:assert/strict';
import { metLeesrecht } from '../scripts/lees-bouwinhoud.mjs';

function diensten(t, rechten = {contents:'read'}, repositories = ['3012WD/websiteproef-inhoud']) {
  const verzoeken = [];
  t.mock.method(globalThis, 'fetch', async (adres, opties) => {
    const url = new URL(adres);
    verzoeken.push(url.pathname);
    if (url.pathname === '/v1/auth/sign-in') {
      assert.equal(url.origin,'https://3012wd-redactieproef.rafloyens.workers.dev');
      assert.equal(opties.redirect,'error');
      return Response.json({session_token:'fictieve-sessie'});
    }
    if (url.pathname === '/v1/auth/session') return Response.json({
      user:{username:'pages-lezer',role:'viewer',must_change_password:false},
      git:{kind:'installation',provider:'github',repository:'3012WD/websiteproef-inhoud',token:'fictieve-github-toegang',
        expires_at:new Date(Date.now()+3600000).toISOString(),permissions:rechten}
    });
    if (url.pathname === '/installation/repositories') {
      assert.equal(url.origin,'https://api.github.com');
      return Response.json({total_count:repositories.length,repositories:repositories.map(full_name=>({full_name}))});
    }
    if (url.pathname === '/v1/auth/sign-out') {
      assert.equal(opties.headers.Authorization,'Bearer fictieve-sessie');
      return Response.json({signed_out:true});
    }
    throw new Error('Onverwacht verzoek');
  });
  return verzoeken;
}
const testhash = 'x'.repeat(43);
test('De inhoudsbouw gebruikt alleen een lezer voor de gekozen repository en sluit ook bij een checkoutfout af',async t=>{
  const routes=diensten(t);
  await assert.rejects(metLeesrecht(testhash, async token=>{
    assert.equal(token,'fictieve-github-toegang');
    throw new Error('Ophalen onderbroken');
  }), /Ophalen onderbroken/);
  assert.deepEqual(routes,['/v1/auth/sign-in','/v1/auth/session','/installation/repositories','/v1/auth/sign-out']);
});
test('Een schrijfbevoegdheid stopt de inhoudsbouw vóór het lezen',async t=>{
  const routes=diensten(t,{contents:'write'});
  await assert.rejects(metLeesrecht(testhash,()=>assert.fail('Geen toegangsrecht verwacht')),/onverwachte rol/);
  assert.equal(routes.at(-1),'/v1/auth/sign-out');
});
test('Een extra installatie-repository wordt afgewezen',async t=>{
  const routes=diensten(t,{contents:'read'},['3012WD/websiteproef-inhoud','3012WD/websiteproef']);
  await assert.rejects(metLeesrecht(testhash,()=>assert.fail('Geen toegangsrecht verwacht')),/uitsluitend/);
  assert.equal(routes.at(-1),'/v1/auth/sign-out');
});
