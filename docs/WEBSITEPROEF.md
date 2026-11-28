# Websiteproef

## Openen en testen

Met Node.js 24 en vanuit de projectmap:

```powershell
npm ci
npm run dev -- --port 4321
```

- Vergelijk [de ruime header](http://127.0.0.1:4321/) met [de compacte header](http://127.0.0.1:4321/proef/compact/).
- Bekijk [de A4-affiche](http://127.0.0.1:4321/proef/affiche/), de agenda, een dossier en een werkgroep.
- Open [lokale Sveltia](http://127.0.0.1:4321/beheer/) in Chrome en kies de projectmap via de optie voor de lokale repository. Deze optie bewerkt de echte lokale JSON-bestanden. Gebruik [de browserzandbak](http://127.0.0.1:4321/beheer/?zandbak) voor een proef in het browsergeheugen met dezelfde fictieve begininhoud.
- Controleer beeld en indeling op 1365 en 390 pixels. De vergelijkingsvarianten delen hun inhoud. Zet een affiche bovenaan met een einddatum en verifieer hoe zowel navigatie als de prominente affiche verschijnen.
- Met `npm test` test je de blokvolgorde, de einddatum, afwijzing van ongeldige inhoud en de gesimuleerde nieuwsbrief. Met een draaiende lokale server controleert `node scripts/controleer-browser.mjs` de site via Playwright. Gebruik `PROEF_CHROME` met het volledige pad naar een bestaande Chrome-installatie of installeer eerst Playwright Chromium.

## Tijdelijke online omgeving

- Code en workflow horen in [3012WD/websiteproef](https://github.com/3012WD/websiteproef). JSON en publieke redactiebeelden horen in [3012WD/websiteproef-inhoud](https://github.com/3012WD/websiteproef-inhoud). Geef de CMS-app uitsluitend toegang tot de inhoudsrepository.
- Selecteer GitHub Actions als Pages-bron. Configureer de variabelen `CMS_INHOUD_REPO` en `CMS_ADDITIONS_URL` samen zodra de app en Worker klaar zijn. Een standaardbuild toont de fictieve lokale inhoud en biedt het CMS met browseropslag zolang beide variabelen leeg zijn.
- Gebruik bij een gerichte publicatie de volledige inhoudscommit als invoer van de Pages-workflow. Als terugval leest de geplande bouw de actuele `main` van de inhoudsrepository. Een opzettelijke foutproef met een lege startpagina liet de bouw mislukken en sloeg de publicatie over. De HTML-controlesom van de live proefpagina bleef gelijk. [GitHub Actions-bewijs](https://github.com/3012WD/websiteproef/actions/runs/46177347650) Het herstellen van een inhoudsversie produceert een nieuwe commit.
- Tijdens de vrijwilligerstest maakt iedere deelnemer met een persoonlijke CMS-login een activiteit, wijzigt een artikelrij, zet een affiche bovenaan met einddatum en wijzigt een dossierindeling. Laat een versie terugzetten en verifieer dat redacteurs vanaf hun rol de broncode en de publicatieworkflow niet kunnen wijzigen. Noteer uitkomsten met de commit en proefdatum. Gebruik tijdens de proef fictieve inhoud en laat de huidige site en DNS als operationele route dienen.

[Sveltia Additions installeren](https://sveltiacms.app/docs/additions/setup) · [Astro op GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
