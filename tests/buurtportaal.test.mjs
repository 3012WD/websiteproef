import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { Opslag } from '../proeven/buurtportaal/opslag.mjs';
import worker from '../proeven/buurtportaal/worker.mjs';
import { publieksarchief } from '../scripts/archiveer-buurtpublicaties.mjs';

function proefdb() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../proeven/buurtportaal/schema.sql', import.meta.url), 'utf8'));
  return {
    prepare(sql) {
      const statement = db.prepare(sql);
      const met = (waarden) => ({
        bind: (...args) => met(args),
        first: () => statement.get(...waarden),
        all: () => ({ results: statement.all(...waarden) }),
        run: () => ({ meta: statement.run(...waarden) }),
      });
      return met([]);
    },
  };
}
const bewoner = { uid: 'u1', email: 'bewoner@example.invalid' };
const ander = { uid: 'u2', email: 'ander@example.invalid' };
const redactie = { uid: 'u3', email: 'redactie@example.invalid', redacteur: true };
const activiteit = {
  titel: 'Fictieve wandeling',
  intro: 'Alleen voor de proef.',
  datum: '2027-03-20',
  aanvang: '09:30',
  locatie: 'Proefplein',
  status: 'gepland',
};
const profiel = {
  titel: 'Proefvereniging',
  intro: 'Voor de vrijwilligerstest.',
  website: 'https://example.org',
  logo: '',
};
test('een bewonerswijziging laat de eerdere publicatie staan tot goedkeuring', async () => {
  const s = new Opslag(proefdb());
  const r = await s.opslaan(bewoner, {
    soort: 'activiteit',
    inhoud: { ...activiteit, email: bewoner.email, geheim: 'verborgen' },
  });
  assert.deepEqual(await s.publiek(), []);
  assert.deepEqual(await s.overzicht(ander), []);
  await assert.rejects(s.beslis(ander, { id: r.id, versie: 1, actie: 'goedkeuren' }), { status: 403 });
  await s.beslis(redactie, { id: r.id, versie: 1, actie: 'goedkeuren' });
  const publiek = (await s.publiek())[0];
  assert.deepEqual(
    Object.keys(publiek).sort(),
    ['id', 'soort', 'titel', 'intro', 'datum', 'aanvang', 'locatie', 'status'].sort(),
  );
  const bijgewerkt = { ...activiteit, status: 'afgelast' };
  await assert.rejects(s.opslaan(ander, { id: r.id, versie: 2, inhoud: bijgewerkt }), { status: 403 });
  await s.opslaan(bewoner, { id: r.id, versie: 2, inhoud: bijgewerkt });
  await assert.rejects(s.opslaan(bewoner, { id: r.id, versie: 2, inhoud: bijgewerkt }), { status: 409 });
  assert.equal((await s.publiek())[0].status, 'gepland');
  await s.beslis(redactie, { id: r.id, versie: 3, actie: 'goedkeuren' });
  assert.equal((await s.publiek())[0].status, 'afgelast');
});
test('bevestigde overdracht en intrekking gelden ook voor organisatieactiviteiten', async () => {
  const s = new Opslag(proefdb());
  const r = await s.opslaan(bewoner, { soort: 'vereniging', inhoud: profiel });
  await assert.rejects(
    s.opslaan(bewoner, { soort: 'activiteit', organisatie: r.id, inhoud: activiteit }),
    { status: 403 },
  );
  await s.beslis(redactie, { id: r.id, versie: 1, actie: 'goedkeuren' });
  const event = await s.opslaan(bewoner, { soort: 'activiteit', organisatie: r.id, inhoud: activiteit });
  assert.equal(event.fase, 'gepubliceerd');
  const claim = await s.opslaan(ander, {
    soort: 'aanspraak',
    organisatie: r.id,
    inhoud: { intro: 'Controleer via de bestuursleden.' },
  });
  await s.beslis(redactie, { id: claim.id, versie: 1, actie: 'goedkeuren' });
  assert.equal((await s.vind(r.id)).eigenaar, ander.uid);
  assert(!(await s.overzicht(bewoner)).some((x) => x.id === event.id));
  await assert.rejects(s.opslaan(bewoner, { id: event.id, versie: 1, inhoud: activiteit }), {
    status: 403,
  });
  await s.opslaan(ander, { id: event.id, versie: 1, inhoud: { ...activiteit, status: 'verplaatst' } });
  await s.beslis(redactie, { id: r.id, versie: 3, actie: 'intrekken' });
  await assert.rejects(s.opslaan(ander, { id: event.id, versie: 2, inhoud: activiteit }), {
    status: 403,
  });
  assert.equal((await s.publiek()).length, 2);
  await s.beslis(redactie, { id: r.id, versie: 4, actie: 'verbergen' });
  assert.deepEqual(await s.publiek(), []);
});
test('ongeldige velden en gelijktijdig gewijzigde aanspraak worden geweigerd', async () => {
  const s = new Opslag(proefdb());
  await assert.rejects(
    s.opslaan(bewoner, { soort: 'activiteit', inhoud: { ...activiteit, datum: '2027-02-29' } }),
    { status: 400 },
  );
  await assert.rejects(
    s.opslaan(bewoner, { soort: 'ondernemer', inhoud: { ...profiel, website: 'ftp://example.org' } }),
    { status: 400 },
  );
  const r = await s.opslaan(bewoner, { soort: 'vereniging', inhoud: profiel });
  await s.beslis(redactie, { id: r.id, versie: 1, actie: 'goedkeuren' });
  const claim = await s.opslaan(ander, {
    soort: 'aanspraak',
    organisatie: r.id,
    inhoud: { intro: 'Proefclaim' },
  });
  await s.opslaan(bewoner, { id: r.id, versie: 2, inhoud: profiel });
  await assert.rejects(s.beslis(redactie, { id: claim.id, versie: 1, actie: 'goedkeuren' }), {
    status: 409,
  });
});
test('herhaalde inzending wordt één keer verwerkt en het Git-archief kiest enkel publieksvelden', async () => {
  const s = new Opslag(proefdb());
  const i = { aanvraag: crypto.randomUUID(), soort: 'activiteit', inhoud: activiteit };
  const een = await s.opslaan(bewoner, i),
    twee = await s.opslaan(bewoner, i);
  assert.equal(een.id, twee.id);
  assert.equal((await s.overzicht(bewoner)).length, 1);
  await assert.rejects(s.opslaan(ander, i), { status: 409 });
  const uitvoer = JSON.parse(
    publieksarchief([
      {
        id: een.id,
        soort: 'activiteit',
        ...activiteit,
        eigenaar: 'fictief',
        email: 'fictief@example.invalid',
        voorstel: 'privé',
      },
    ]),
  )[0];
  assert.deepEqual(uitvoer, { id: een.id, soort: 'activiteit', ...activiteit });
});
test('worker weigert ongeconfigureerde en onbevoegde toegang; de interne proef verschijnt alleen op expliciete proefvraag', async () => {
  const db = proefdb(),
    s = new Opslag(db);
  const r = await s.opslaan(bewoner, { soort: 'vereniging', inhoud: profiel });
  await s.beslis(redactie, { id: r.id, versie: 1, actie: 'goedkeuren' });
  const env = {
    MODUS: 'interne-proef',
    FIREBASE_PROJECT: 'demo',
    FIREBASE_API_KEY: 'test',
    SITE_ORIGINS: 'https://example.org',
    DB: db,
  };
  const req = (pad, init) => new Request('https://example.net' + pad, init);
  assert.equal((await worker.fetch(req('/publiek'), {})).status, 503);
  const zonderFirebase = { ...env, FIREBASE_PROJECT: '', FIREBASE_API_KEY: '' };
  assert.deepEqual(await (await worker.fetch(req('/publiek'), zonderFirebase)).json(), []);
  assert.equal((await worker.fetch(req('/overzicht'), zonderFirebase)).status, 401);
  assert.equal((await worker.fetch(req('/aanmelden'), zonderFirebase)).status, 503);
  assert.equal((await worker.fetch(req('/publiek'), { ...zonderFirebase, MODUS: 'publiek' })).status, 503);
  assert.equal((await worker.fetch(req('/overzicht'), env)).status, 401);
  assert.equal(
    (await worker.fetch(req('/overzicht', { headers: { Origin: 'https://ander.example.org' } }), env))
      .status,
    403,
  );
  assert.deepEqual(await (await worker.fetch(req('/publiek'), env)).json(), []);
  assert.equal((await (await worker.fetch(req('/publiek?proef=1'), env)).json()).length, 1);
  assert.equal(
    (await (await worker.fetch(req('/publiek'), { ...env, MODUS: 'publiek' })).json()).length,
    1,
  );
});
test('Firebase-introspectie en interne UID-lijst bepalen toegang en redactiebevoegdheid', async (t) => {
  const nu = Math.floor(Date.now() / 1000);
  const claims = {
    aud: 'buurtproef',
    iss: 'https://securetoken.google.com/buurtproef',
    sub: bewoner.uid,
    exp: nu + 600,
    auth_time: nu,
    email_verified: true,
  };
  const token = 'header.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.handtekening';
  const account = {
    localId: bewoner.uid,
    email: bewoner.email,
    emailVerified: true,
    validSince: String(nu - 10),
  };
  let firebaseGeldig = true;
  const check = t.mock.method(globalThis, 'fetch', async (url, opties) => {
    assert.equal(new URL(url).hostname, 'identitytoolkit.googleapis.com');
    assert.equal(JSON.parse(opties.body).idToken, token);
    return firebaseGeldig ? Response.json({ users: [account] }) : new Response('', { status: 400 });
  });
  const aanvraag = () =>
    new Request('https://worker.example/overzicht', { headers: { Authorization: 'Bearer ' + token } });
  const env = {
    MODUS: 'interne-proef',
    FIREBASE_PROJECT: 'buurtproef',
    FIREBASE_API_KEY: 'test',
    DB: proefdb(),
    SITE_ORIGINS: 'https://example.org',
    PROEF_UIDS: '',
    REDACTIE_UIDS: bewoner.uid,
  };
  assert.equal((await worker.fetch(aanvraag(), env)).status, 403);
  env.PROEF_UIDS = bewoner.uid;
  let data = await (await worker.fetch(aanvraag(), env)).json();
  assert.deepEqual(data.gebruiker, { ...bewoner, redacteur: true });
  env.REDACTIE_UIDS = '';
  data = await (await worker.fetch(aanvraag(), env)).json();
  assert.equal(data.gebruiker.redacteur, false);
  account.disabled = true;
  assert.equal((await worker.fetch(aanvraag(), env)).status, 401);
  account.disabled = false;
  firebaseGeldig = false;
  assert.equal((await worker.fetch(aanvraag(), env)).status, 401);
  assert.equal(check.mock.callCount(), 5);
});
