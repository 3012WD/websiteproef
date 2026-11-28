# De websiteproef gebruiken

## Starten

Open de [tijdelijke startpagina](https://3012wd.github.io/websiteproef/) en de [vergelijking van fotobronnen en tekening](https://3012wd.github.io/websiteproef/beeldbronnen/). De bestaande verenigingswebsite regelt de gewone dagelijkse werking. De actuele stand van de online accounts en verzending staat in [Beheer en overdracht](BEHEER.md).

Gebruik voor lokaal werk Node.js 24. Voer vanuit de projectmap uit:

```powershell
npm ci
npm run dev -- --port 4321
```

Open de [lokale startpagina](http://127.0.0.1:4321/). Met `npm test` voer je de regressietoetsen uit. Met `npm run build` bouw je de statische site in `dist/`. Voor de Pages-variant gebruikt de workflow `PROEFSITE_PAD=/websiteproef`. Bij de browsercontrole kan `PROEF_CHROME` het volledige pad naar een bestaande Chrome-installatie bevatten.

## Beeld en navigatie

1. Open de startpagina op een groot scherm en op een telefoon. Test het menu, de leesinstellingen, de vrijwilligerspin, ‘Lid worden’ en de links naar de formulieren en naar het buurtportaal. Gebruik ook alleen het toetsenbord. Vergroot de letters en kies in het besturingssysteem ‘minder beweging’.
2. Open de vergelijking van bronfoto’s en tekening. Schuif van de fotomontage naar de tekening. Controleer de Sint-Martinustoren, de rechte kanaaloever en het E314-dek, de industrie en de vijveroever. Beoordeel de aangepaste mobiele montage en de A4-afdruk. De twee eerdere stalen blijven beschikbaar als historiek van de tekenstijl. [Beeldbestanden en herkomst](BEELDTAAL.md)
3. Vind een activiteit via de datumlijst en de maandkalender. De gewone agenda mag leeg zijn. In een aangewezen proef met fictieve activiteiten controleer je een datum, afgelasting, detailpagina en agenda-export. Zoek ook het dossier over de vijvers, een werkgroep en een verkiezingsvraag uit 2018.
4. Zoek in ‘Alle dorpspagina’s’ op ‘voedselbos’ en ‘dorpscafe’. Open ‘Buurtmoestuin’ voor de bijbehorende tekst over de pastorijtuin. Test één oude link uit de migratiematrix, een doorverwijzing van een verenigingspagina en een bronverwijzing naar de oorspronkelijke Google Site. [Volledige migratiematrix](INHOUDSMIGRATIE.md)

## Werken met eigen rollen

**Webredactie.** Gebruik voor een vrijblijvende proef de [lokale CMS-zandbak](http://127.0.0.1:4321/beheer/?zandbak). De lokale mapmodus kan bestanden in de gekozen repository wijzigen. Laat twee vrijwilligers de online CMS-koppeling elk met een eigen account toetsen. Laat hen zelfstandig een activiteit met fictieve gegevens invoeren, een affiche vooraan zetten en laten aflopen, een bestaande tekst bewerken, de voorbeeldweergave vergelijken met het resultaat en een versie terugzetten. Gebruik bij oefenactiviteiten het veld ‘Oefeninhoud’. Leg het onderscheid uit tussen de publieke opslag in Git en de oefeninhoud die de publieke pagina’s verbergen.

**Buurtportaal.** Zonder ingesteld cloudadres kan men de rollenproef per browsertab gebruiken. Laat een proefbewoner een activiteit indienen. De proefredacteur ziet de aanvraag en keurt ze goed of wijst ze af. Laat de proefvereniging een eigen profiel en activiteit bijwerken, controleer de publicatie en test een overdracht of intrekking. De aparte interne cloudproef controleert of echte registratie, bevestiging en herstel voor geautoriseerde buurtproefaccounts werken. [Portaalhandleiding en proefscenario’s](../proeven/buurtportaal/README.md)

**Nieuwsbrief.** De publieke proef toont de bestaande inschrijf- en uitschrijfroute via het vaste Google Sites-adres, tenzij een intern Google-proefformulier is ingesteld voor de bouw. De twee aangewezen verzenders testen inschrijven, bevestigen, een ontvangen proef beoordelen, archiveren en afmelden in de afgeschermde Google-inrichting. Vergelijk bij een onderbreking de feitelijke uitkomst vóór hervatten. De huidige proefcode is beperkt tot geautoriseerde testadressen. [Google-inrichting en lokale tests](../proeven/nieuwsbrief/README.md)

## Technische overdracht

- Code en workflow staan in [3012WD/websiteproef](https://github.com/3012WD/websiteproef). Publieke CMS-inhoud en redactiebeelden zijn bestemd voor [3012WD/websiteproef-inhoud](https://github.com/3012WD/websiteproef-inhoud). De variabelen `CMS_INHOUD_REPO` en `CMS_ADDITIONS_URL` worden samen ingesteld. Als beide ontbreken gebruikt de online bouw de gebundelde inhoud en het CMS met testopslag.
- De Pages-workflow bouwt bij een wijziging op `main`, op schema of op een handmatige opdracht. De invoer `inhoudscommit` selecteert een specifieke inhoudsversie. Een eerdere opzettelijke foutproef met een ongeldige startpagina bevestigde dat de vorige publicatie intact bleef. [Historisch bouwbewijs](https://github.com/3012WD/websiteproef/actions/runs/46177347650)
- De portaalvariabele `PUBLIC_BUURTPORTAAL_API` selecteert de goedgekeurde Worker. `PUBLIC_NIEUWSBRIEF_FORMULIER` kan de verenigingsformulieren in een interne proefbuild vervangen. Privéwaarden en proefadressen horen alleen bij de afgeschermde diensten. Na de praktijktest noteert de verantwoordelijke per proef datum, rol, resultaat en de geteste inhouds- en codeversie in het overdrachtsdossier.

## De bouw laten lezen uit het private inhoudsarchief

De proefcode en de statische Pages-site zijn openbaar. Het inhoudsarchief is privé. Sveltia Additions geeft de speciale bouwgebruiker met de rol *viewer* een installatiebewijs dat hoogstens ongeveer een uur bruikbaar is. De lezer is beperkt tot de inhoudsrepository en heeft leesrechten voor inhoud, repositorygegevens, pull requests en commitstatussen. Het geheim waarmee de lezer zich aanmeldt heet `PAGES_LEZER_PREHASH`. Het staat versleuteld in de Actions-instellingen van de coderepository. Behandel ook die vooraf berekende wachtwoordwaarde als een volwaardig inloggeheim. De permanente wachtwoordwaarde van de dienstgebruiker wordt in de Windows-kluis van de technische beheerder bewaard.

Bij elke bouw controleert [de leesstap](../scripts/lees-bouwinhoud.mjs) het vaste Worker-adres, de verwachte rol, de toegekende GitHub-rechten en de lijst met werkelijk toegankelijke repositories. De Git-kloon ontvangt de tijdelijke toegang uitsluitend in zijn procesomgeving. De leesstap beëindigt de Sveltia-sessie zodra de kloon klaar is, ook bij een fout. Daarna kiest hij de inhoudscommit uit de geschiedenis van de hoofdbranch. De volgende bouwstappen krijgen geen aanmeldgegeven. Een afwijkende rol, een extra repository, een ongeldig bouwgeheim of een onbereikbare dienst laat de bouw mislukken.

Gebruik de vaste repositoryvariabelen `CMS_INHOUD_REPO=3012WD/websiteproef-inhoud` en `CMS_ADDITIONS_URL=https://3012wd-redactieproef.rafloyens.workers.dev`. Als de dienst wordt overgedragen, wijzigt de technische beheerder eerst het wachtwoord volgens de Sveltia-procedure, bewaart de nieuwe waarde in de eigen Windows-kluis en vervangt het Actions-secret met de GitHub-public-key. Toets daarna het lezen en afmelden met de verenigingsinhoud en controleer de eerstvolgende Pages-build. De coderepo, de Actions-logboeken en de bouwartefacten zijn ongeschikt voor persoonlijke adressen, wachtwoorden, admin- en herstelsleutels.

## Later de eigen dorpsfoto’s gebruiken

Bewerk **Startpagina → Hoofdpagina**. Onder **Vervangende dorpscollage** selecteer je de nieuwe vrijgegeven tekening en vul je de beeldbeschrijving in. Een apart mobiel bestand kan onder **Mobiele uitsnede van de eigen collage**. Met lege beeldvelden toont de startpagina de ingebouwde goedgekeurde collage. Onder **Eigen openingsfilm** kan de redactie een MP4 of WebM tot 24 MB uploaden. Het stilstaande beeld blijft bij verminderde beweging beschikbaar. Leg bij nieuwe foto’s de maker, gebruiksrechten en plaats vast. Werk bij een nieuwe collage ook de bronvergelijking bij.
