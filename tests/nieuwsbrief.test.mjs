import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const script = await readFile(new URL('../proeven/nieuwsbrief/Proefnieuwsbrief.gs', import.meta.url), 'utf8');

function proef(auteur = 'eerste@example.test', stuurFout = false) {
  const eigenschappen = new Map(Object.entries({
    PROEFVERZENDERS: 'eerste@example.test,tweede@example.test',
    TESTADRESSEN: 'test@example.test',
    ARCHIEFADRES: 'archief@example.test',
    PROEFEDITIE: 'voorbeeld-editie',
  }));
  const ingestuurd = [];
  const context = vm.createContext({
    Session: { getActiveUser: () => ({ getEmail: () => auteur }) },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (sleutel) => eigenschappen.get(sleutel), setProperty: (sleutel, waarde) => eigenschappen.set(sleutel, waarde),
    }) },
    MailApp: {
      getRemainingDailyQuota: () => 100,
      sendEmail: ({ to }) => { if (stuurFout) throw new Error('Uitkomst onbekend'); ingestuurd.push(to); },
    },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'sha256' },
      computeDigest: (soort, inhoud) => createHash(soort).update(inhoud).digest(),
      base64EncodeWebSafe: (bytes) => bytes.toString('base64url'),
    },
    console: { log() {} },
  });
  vm.runInContext(script, context);
  return { context, ingestuurd };
}

test('De editie gaat eenmalig naar het testadres en het archief', () => {
  const { context, ingestuurd } = proef();
  assert.equal(context.meetProefquotum(), 100);
  assert.equal(context.verstuurProefeditie().ingediend, 2);
  assert.equal(context.verstuurProefeditie().overgeslagen, 2);
  assert.deepEqual(ingestuurd, ['test@example.test', 'archief@example.test']);
});

test('Een onbekende verzender wordt geweigerd en een onzekere verzending herhaalt niet', () => {
  assert.throws(() => proef('onbekend@example.test').context.verstuurProefeditie(), /geen toegang/);
  const { context } = proef('tweede@example.test', true);
  assert.equal(context.verstuurProefeditie().teOnderzoeken, 2);
  assert.equal(context.verstuurProefeditie().overgeslagen, 2);
});
