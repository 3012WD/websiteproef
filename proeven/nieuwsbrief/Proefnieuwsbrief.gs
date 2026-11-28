/**
 * Standalone Apps Script. De proef is beperkt tot drie afgesproken testadressen.
 * Gebruik een Workspace-account van de vzw en stel de eigenschappen serverzijdig in.
 */
function meetProefquotum() {
  controleerVerzender_();
  return MailApp.getRemainingDailyQuota();
}

function verstuurProefeditie() {
  const auteur = controleerVerzender_();
  const instellingen = PropertiesService.getScriptProperties();
  const editie = instellingen.getProperty('PROEFEDITIE') || '';
  const adressen = leesAdressen_(instellingen.getProperty('TESTADRESSEN'));
  const archief = leesAdressen_(instellingen.getProperty('ARCHIEFADRES'));
  if (!/^[a-z0-9-]{1,40}$/.test(editie) || adressen.size < 1 || adressen.size > 3 || archief.size !== 1) {
    throw new Error('Stel de editie, één tot drie testadressen en één archiefadres in.');
  }
  const ontvangers = new Set([...adressen, ...archief]);
  const slot = LockService.getScriptLock();
  if (!slot.tryLock(2000)) throw new Error('Er loopt al een proefverzending.');
  try {
    const lopend = [...ontvangers].filter((adres) => !instellingen.getProperty(sleutel_(editie, adres)));
    if (MailApp.getRemainingDailyQuota() < lopend.length) {
      throw new Error('Onvoldoende quotum om deze proef te starten.');
    }
    const resultaat = { verzender: auteur, ingediend: 0, overgeslagen: ontvangers.size - lopend.length, teOnderzoeken: 0 };
    for (const adres of lopend) {
      const sleutel = sleutel_(editie, adres);
      instellingen.setProperty(sleutel, 'te-onderzoeken');
      try {
        MailApp.sendEmail({
          to: adres, name: '3012WD · Proef',
          replyTo: [...archief][0], subject: '[PROEF 3012WD] ' + editie,
          body: 'Fictieve nieuwsbrief van 3012WD. Deze mail dient om bezorging en archivering te testen.',
          htmlBody: '<h1>Proefnieuwsbrief 3012WD</h1><p>Fictieve editie om bezorging en archivering te testen.</p>',
        });
        instellingen.setProperty(sleutel, 'ingediend');
        resultaat.ingediend++;
      } catch (_) {
        resultaat.teOnderzoeken++;
      }
    }
    console.log(JSON.stringify({ ingediend: resultaat.ingediend, overgeslagen: resultaat.overgeslagen, teOnderzoeken: resultaat.teOnderzoeken }));
    return resultaat;
  } finally {
    slot.releaseLock();
  }
}

function controleerVerzender_() {
  const auteur = Session.getActiveUser().getEmail().trim().toLowerCase();
  const bevoegden = leesAdressen_(PropertiesService.getScriptProperties().getProperty('PROEFVERZENDERS'));
  if (!auteur || !bevoegden.has(auteur)) throw new Error('Je account heeft geen toegang tot deze proef.');
  return auteur;
}

function leesAdressen_(waarde) {
  const adressen = (waarde || '').split(',').map((adres) => adres.trim().toLowerCase()).filter(Boolean);
  if (adressen.some((adres) => !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(adres))) {
    throw new Error('Een ingesteld e-mailadres is ongeldig.');
  }
  return new Set(adressen);
}

function sleutel_(editie, adres) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, editie + '\n' + adres);
  return 'status_' + Utilities.base64EncodeWebSafe(bytes);
}
