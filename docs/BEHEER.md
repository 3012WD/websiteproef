# Beheer en overdracht

## Actuele overdracht · 29 november 2026

De vernieuwde site staat op [GitHub Pages](https://3012wd.github.io/websiteproef/). Voor wijzigingen aan een werkgroep, een praktisch dossier of de agenda start de redactie bij [Websitebeheer](https://3012wd.github.io/websiteproef/beheer/). De 45 openbare dorpspagina’s, 50 dossierstukken en het private archief zijn beschreven in [Inhoudsmigratie](INHOUDSMIGRATIE.md). Het portaal gebruikt de afzonderlijke openbare Worker met de 30 bestaande verenigingen. [Profielaanvragen, moderatie en herstel](../proeven/buurtportaal/README.md).

De [QR-ingang op het eigen domein](https://www.3012wd.be/dorpscafe-2026) leidt met één klik naar de evenementpagina. De [drukwerkhandleiding](../scripts/drukwerk/LEESMIJ.md) beschrijft hoe de affiche wordt herbouwd bij een redactionele wijziging. De evenementpagina en de gedownloade A4- en webversie zijn gecontroleerd na de vervanging van de petanquetekening.

De vereniging beslist nog over de omschakeling van het volledige domein en de eerste nieuwsbriefcampagne. Eigen dorpsfoto’s kunnen de tijdelijke goedgekeurde openingscollage later vervangen.

## Historische stand op 28 november 2026

| Onderdeel | Uitgevoerd en getoetst | Eerstvolgende stap en eigenaar |
| --- | --- | --- |
| Bestaande site en bronnen | Alle 57 Google Sites-paden en hun rechtstreekse Google-bron antwoordden anoniem met HTTP 200. Er zijn 57 leesversies, 51 statische doorverwijzingen en zes bestaande functionele ingangen. Op 390 px zijn de oude Bellefroid-link, de gids en het zoeken zonder accenten getest. | De werkgroepen beoordelen 10 insluitingen, 22 tekstlinks naar bronmateriaal en 34 beeldverwijzingen. Controleer oude QR-codes en links uit eerdere mails. [Migratiematrix](INHOUDSMIGRATIE.md) |
| Ontwerp | De opdrachtgever heeft de fotogebaseerde collage in pen en kleurvlak goedgekeurd voor de proef, tot hij eigen foto’s aanlevert. De toenmalige ontwerpbeoordeling behandelde de openingsheader, de mobiele montage, de vier fotografische aanzichten en de hertekening van het kaartlogo. De huidige bronregistratie staat bij de bestanden. | De opdrachtgever levert later eigen fotoreferenties aan. De vereniging beoordeelt het kaartlogo en de werkstroom. [Beeldtaal](BEELDTAAL.md) |
| Proefsite en CMS | De Sveltia-Worker is ingericht, inclusief een privé GitHub-app die uitsluitend op de inhoudsrepository is geïnstalleerd. Twee interne redacteurs hebben een eigen gebruikersnaam met tijdelijk wachtwoord. De bouwlezer heeft alleen leesrecht. Persoonlijke adressen en wachtwoorden horen uitsluitend in vertrouwd beheer. | De twee redacteurs toetsen aanmelding, bewerking, publicatie en herstel. De vereniging beslist daarna over de livewerkwijze. |
| Buurtportaal | Onder de verenigingsaccount is Firebase Spark ingericht met Analytics uit. E-mail/wachtwoord en bevestiging werken. De afzonderlijke Cloudflare-Worker gebruikt een Europese D1-proefdatabase. De echte browsertest liep van aanmelding en een fictieve inzending tot goedkeuring, agenda en intrekking. Eén uitdrukkelijk toegestane verificatiemail ging naar de verenigingsmailbox. Na afloop zijn beide publieke feeds leeg. | Technisch beheer test met de vereniging nog overdracht en herstelling en beslist over openstelling. De rollenproef blijft beschikbaar via ?oefen=1. [Portaalhandleiding](../proeven/buurtportaal/README.md) |
| Nieuwsbrief | Het Google for Nonprofits-organisatiedashboard is op 28 november 2026 onder de gecontroleerde verenigingsaccount bekeken. Het toont voor vzw 3012WD de status ‘In behandeling’. Goodstack verifieert de organisatie. Google noemt een gebruikelijke doorlooptijd van 2 tot 14 werkdagen, vraagt de verzonden verificatiemail te beantwoorden en meldt de uitkomst per e-mail. De gratis Workspace-editie is nog niet geactiveerd. De code voor twee Apps Script-proeven behandelt aanmelding, bevestiging en afmelding, proefmail, verzendcontrole en Gmail-archief. Twee interne mailadressen zijn privé aangeleverd. | De vertegenwoordiger volgt Goodstack en Google op. Na activering van de gratis Workspace-editie toetsen bevoegde personen de afzender, werkelijke ontvangst, quota en aflevering bij de afgesproken providers. [Nieuwsbriefhandleiding](../proeven/nieuwsbrief/README.md) |
| Domein en productie | De bestaande site, Gmail, Drive en Photos blijven bij de vereniging in gebruik. De eerdere DNS-controle toonde Cloudflare-nameservers en een strikt uitgelijnd DMARC-beleid. | Controleer de actuele zone en eigenaar vóór iedere wijziging. De vereniging beslist afzonderlijk over de omschakeling en de eerste live verzending. |

## Dagelijks werken

- **Webredacteur.** Log persoonlijk in op Websitebeheer. Bewerk een bestaande dorpspagina of een gestructureerde activiteit. Rangschik de startblokken, controleer een afficheperiode in Europa/Brussel, test de voorvertoning en bekijk na een publicatie de bouwstatus en de werkelijke pagina. Vink ‘Oefeninhoud’ aan voor fictieve inhoud. Ook oefenmateriaal in Git moet geschikt zijn voor publieke inzage.
- **Privacypagina.** Open na uitrol **Websitebeheer → Vaste pagina’s → Privacy**. Bewerk **Titel** of **Inhoud**, controleer **Voorbeeld** en kies **Opslaan**. Het bestuur bevestigt inhoudelijke wijzigingen.
- **Bewoner, vereniging of ondernemer.** Via ‘Inloggen’ kan een bewoner een activiteit indienen. Een erkende vertegenwoordiger kan het eigen profiel en de eigen activiteiten rechtstreeks beheren. Een nieuw profiel of een aanvraag tot beheer van een bestaande organisatie komt bij een moderator terecht. De moderator controleert de bevoegdheid bij de organisatie, beoordeelt bijdragen en kan een publicatie intrekken of het beheer overdragen.
- **Aanvraag bij de vzw.** ‘Lid worden’ biedt een buurtaccount, contact met de vzw en de nieuwsbrief. De statuten uit 2018 beschrijven aanvaarding door de raad van bestuur en bekrachtiging door de algemene vergadering. Het bestuur bevestigt de actuele procedure en de tekst bij de knop. Het private ledenregister wordt door de vzw bijgehouden.
- **Nieuwsbriefredacteur en verzender.** Redacteurs schrijven samen in Google Docs. Minstens twee aangewezen personen krijgen persoonlijk het recht om een eigen proef te beoordelen en een editie te starten. Eén vaste Google-identiteit bewaart de verzonden editie in Gmail. De beperkte Sheet bevat de status per adres. Vergelijk de 348 bestaande vermeldingen met de geregistreerde afmeldingen en de bekende herkomst vóór de overgang. Publiceer een nagekeken webversie in het CMS.
- **Technische beheerders.** Twee personen verzorgen waar mogelijk eigendom en herstel van GitHub, Cloudflare, domein en Google. De website-app krijgt alleen toegang tot de inhoudsrepository. Controleer de ondersteunde tweede factor per dienst en per rol. Verstrek persoonlijke toegangen, verwijder die bij vertrek en controleer eigenaarschap van triggers, profielen en documenten.

## Google-toegang en gegevens

Controleer telkens het actieve verenigingsadres in de browser of de actieve GitHub-organisatie vóór je een bron opent of publiceert. Eerdere broncontrole identificeerde de verenigings-Google-account voor Sites, Gmail, Contacten, Drive en Photos. De afzonderlijke Gmail-connector bleek destijds aan een andere identiteit gekoppeld. Controleer dit opnieuw wanneer de sessie of de koppeling verandert.

Gmail-delegatie, Drive-maprechten en Photos-albumdeling worden afzonderlijk toegekend en ingetrokken. Bewaar onverwerkte bronnen, adreslijsten, bevestigingen, afmeldingen, persoonlijke accounts, interne testadressen, vertrouwelijke concepten en herstelcodes in hun aangewezen afgeschermde omgeving. Git houdt ook historische inhoud bij. Haal goedgekeurde, geanonimiseerde webkopieën van foto's uit de verenigingsbibliotheek. Controleer onderschrift, beeldrecht, herkenbaarheid en metadata vóór publicatie. [Gmail-delegatie](https://support.google.com/mail/answer/138350?co=GENIE.Platform%3DDesktop&hl=nl) · [Google Photos-selectie](https://developers.google.com/photos/support/updates)

## Vrijgave en herstel

1. Leg de keuze van startpagina, stijl, kaartlogo en redactiewerkstroom vast met datum, eigenaar en onderbouwing. Registreer de toetsresultaten van beide vrijwilligers. Het bestuur bepaalt de formulering van vzw-lidmaatschap, de bevoegdheden, het bewaarbeleid en de actuele privacytekst.
2. Maak een beperkte back-up van de sitebron, de bevoegdheden en de actieve systemen. Test een eerdere CMS-versie herstellen, een D1-kopie terugzetten en een verzendidentiteit vervangen. Noteer alleen de verwijzing naar de afgeschermde beheerinformatie. Op publieke Git-opslag kan een gelekt bestand ook na een herstelcommit in de geschiedenis staan. Meld een incident direct aan het bestuur en de technische beheerder.
3. Controleer domeinverificatie, oude en nieuwe DNS, SPF/DKIM/DMARC en de werkende terugvalroute. Test de website op het tijdelijke Pages-adres. Valideer HTTPS en oude links na de goedgekeurde domeinwijziging. Een mislukte websitebuild hoort de vorige geslaagde publicatie beschikbaar te laten. De openbare domeinomschakeling vergt een afzonderlijke bestuursbeslissing.
4. Bewaar vóór een mailcampagne de goedgekeurde versie. Bij een onzekere aflevering controleert de verzender de stand vóór een nieuwe poging. Behandel afmeldingen tot vlak vóór verzending. Sla in Gmail één archiefkopie zonder persoonlijke afmeldlink op. De eerste verzending aan het echte bestand volgt op de afzonderlijke goedkeuring van de vereniging.

## Eerdere voortgang op 28 november 2026

Onderstaande toenmalige werknotities leggen de twee referentierondes vast. De keuze van Onderdijks en de actuele stand van de uitvoering staan bovenaan.

De vereniging wil de visuele richting opnieuw bepalen aan de hand van echte websites. De referenties zijn Visit Milo, Dorpsraad Hippo, Gwynns Falls, Govanhill Baths, Oak Park Arts District en Discover Frome. Zie de lokale map output/websitevoorbeelden/2026-11-28 voor de screenshots. De volgende aanpassing van de websiteproef volgt op de keuze van de vereniging. De vereniging heeft gemeld dat de Cloudflare-machtiging is verleend.

De tweede ronde vergelijkt de startpagina’s van Bosch & Vaart, Totnes, Tuinwijk Utrecht, Samen Het Onderdijks, Old Town Lafayette en Bartram’s Garden. In `output/websitevoorbeelden/2026-11-28-ronde-2` staan de vergelijker en de originele screenshots, met voorbeelden van agenda’s en ondernemersgidsen. De vereniging beoordeelt de indeling, typografie en beeldtaal en beslist daarna welke bouwstenen bruikbaar zijn voor de volgende proef.

## Afgeschermde bouwtoegang en persoonlijke eerste aanmelding

Bij de technische proef op 28 november 2026 bevestigde GitHub dat de Sveltia-bouwlezer uitsluitend toegang had tot de private inhoudsrepository. De controle las de echte startconfiguratie en testte een Git-kloon. Meteen na afmelden weigerde GitHub het gebruikte token met HTTP 401. De Git-configuratie van de kloon bevatte geen authenticatieheader. De repositoryvariabelen en de versleutelde Actions-vermelding zijn gecontroleerd. De [eerste gezamenlijke build en publicatie](https://github.com/3012WD/websiteproef/actions/runs/46196177494) zijn geslaagd. De online tekening was bytegelijk aan het gecontroleerde bestand. Chrome verifieerde de mobiele en desktoproute, de bronvergelijking, de afdrukweergave en de sandbox. De online technische beheerder kon persoonlijk inloggen en zag de 57 bewerkbare dorpspagina’s. [Instellingen en herstel](WEBSITEPROEF.md)

De twee persoonlijke proefredacteurs hebben elk een eigen tijdelijke aanmelding. De technische beheerder bewaart de privécontactkoppeling en het beginwachtwoord in Windows Credential Manager. Bij commits gebruikt Sveltia voor hen het niet-persoonlijke terugvaladres van de Worker. De eerste login vraagt een nieuw, persoonlijk wachtwoord. Wie het eerder ingestelde beginwachtwoord later nog toont, krijgt daarmee geen toegang meer na de eerste wissel.

Op de oorspronkelijke beheer-pc kan de verantwoordelijke de tool [Toon-Proefwachtwoord.ps1](../scripts/Toon-Proefwachtwoord.ps1) handmatig openen met PowerShell. Kies één van de twee proefredacteurs wanneer PowerShell naar `Redacteur` vraagt. Na een klik op **Tijdelijk tonen** verschijnt dat ene wachtwoord in een lokaal dialoogvenster. Het verdwijnt na twintig seconden, bij wisselen van venster of bij sluiten. Het hulpmiddel vult geen klembord, verstuurt geen bericht en schrijft het beginwachtwoord niet naar de terminal, Git of een bestand. Alleen de Windows-gebruiker die de persoonlijke kluisvermeldingen bezit kan het dialoogvenster zo gebruiken.

## Praktijktest van het online CMS

Op 28 november 2026 heeft de technische proefbeheerder in het online CMS één gemarkeerde oefenactiviteit bewerkt en via hetzelfde scherm weer hersteld. De inhoudscommits zijn `d99d0fed` en `ad86bf05`. De controle op het bestand, de oefenstatus en de afgeschermde commitgegevens slaagde. Bij opslaan schrijft Sveltia sommige lege velden als null of een lege tekst. De inhoudsvalidatie accepteert beide vormen. Het herstelbestand is ook in de lokale begininhoud opgenomen. Het bestuur en de twee aangewezen vrijwilligers kunnen nu de eigen werkwijze toetsen. In de proef haalt GitHub wijzigingen op bij de eerstvolgende periodieke bouw (elk halfuur gepland) of bij een handmatige bouw door een beheerder.

## 29 november 2026 · correctie van de kaartillustraties

De acht afgewezen afbeeldingen voor de werkgroepen, dorpsgids en nieuwsbrief zijn uit de lokale publieke bronmap gehaald. De kaarten behouden hun beschrijvingen en contactgegevens. Het afzonderlijke voorbeeld voor WD Milieu staat lokaal onder `tmp/beeldvoorstel-wd-milieu.png`. Het gebruikt dezelfde pixels als de collage en staat buiten de website. De vereniging beoordeelt de richting voor volgende kleine illustraties.

## 29 november 2026 · illustraties, portaal en mailtest

De startpagina toont de goedgekeurde Bellefroid-uitsnede en zes andere thematische kaarten. De nieuwsbrief heeft een eigen illustratie. De lokale productieopbouw met Pages-basispad maakte 260 pagina’s. De dertig geautomatiseerde tests slaagden, evenals de browsercontrole op desktop en twee mobiele breedten. De openbare buurtportaal-Worker levert de 30 historische verenigingen. De rol voor het beheer van nieuwe profielen hoort bij de geverifieerde verenigingsidentiteit.

De vereniging heeft het eigen Apps Script geautoriseerd. De webapp is geïmplementeerd onder de verenigingsaccount. De bevestigingsmail en de afmeldmail gingen elk één keer naar de verenigingsmailbox. Beide persoonlijke links zijn in een uitgelogde browser geopend, bevestigd en aan de getoonde eindstatus getoetst. De bestaande contactgroep en de oude formulieren worden afzonderlijk met het privéregister vergeleken. Bij oplevering vraagt het bestuur nog de domeinomschakeling voor de gehele site en de eerste campagne vrij te geven.

## QR-ingang van het Dorpscafé · 29 november 2026

De verenigingsaccount heeft op het bestaande domein een extra, verborgen topniveau-pagina voor het Dorpscafé gepubliceerd. Het publicatieoverzicht toonde uitsluitend deze toevoeging. Zonder account zijn het oude QR-pad, de gegevens en de bestemming van de knop gecontroleerd. Beide pagina’s gaven HTTP 200. De knop opende de vernieuwde evenementpagina en de oude hoofdnavigatie bevatte de nieuwe ingang niet. De 57 oorspronkelijke bronpagina’s blijven de historische migratie-inventaris. Bij de latere domeinwissel behoudt de technisch beheerder exact hetzelfde QR-pad. De vereniging test vóór verspreiding nog een fysieke proefdruk. [QR-ingang](https://www.3012wd.be/dorpscafe-2026) · [Drukwerkhandleiding](../scripts/drukwerk/LEESMIJ.md)

## 29 november 2026 · petanque op de evenementpagina en de affiche

Op verzoek van de vereniging is de sterk verzadigde petanqueprent vervangen. De nieuwe pentekening volgt de groepsfoto op de echte baan, met de witte pastorij en de kerktoren erachter. De hoge-resolutieversie in de private mediamap voedt de evenementpagina en de beide drukformaten. De QR-code is opnieuw softwarematig uit beide herbouwde PDF’s en het webbeeld gelezen en wijst naar de gepubliceerde dorpscafé-ingang. Bij een nieuwe versie van een evenementbeeld of affiche verandert de bestandslink zodat eerder gedownloade afbeeldingen in de browser worden vernieuwd.

**29 november 2026 · nieuwsbriefbeheer.** De actieve lijst, aan- en afmeldformulieren en bijbehorende antwoordbladen zijn onder de verenigingsaccount vergeleken. Het bestaande private register telt 348 actieve adressen en 28 afgemelde adressen. Alle 376 geïmporteerde regels zijn in de Google-spreadsheet herlezen en met de afleiding vergeleken. De 24 twijfelgevallen staan apart op het private controletabblad. Aanmeldingsdatums en toestemmingen zijn alleen uit een beschikbare bron overgenomen. De publieke formuliermodus is ingeschakeld na de migratie. Er gingen uitsluitend de twee afgesproken testmails naar de verenigingsmailbox. Zolang op het oude domein ook de oude formulieren actief zijn, controleert de nieuwsbriefbeheerder hun nieuwe reacties vóór een verzending. [Beheer van het formulier](../proeven/nieuwsbrief/README.md)

## 29 november 2026 · bijstelling van dorpsnaam, beelden en leesversies

De actuele naamgeving, het nieuwe toekomstbeeld en de A4-affiche staan in het besluitenregister. Het hoofdbeeld van het Dorpscafé komt rechtstreeks uit het gekozen CMS-galerijbeeld. De andere petanqueprent verschijnt ook op de homepage en op de affiche. De webpagina toont een gecomprimeerde, aanklikbare affiche die de volledige A4 opent. Voor de leesversies met aangepaste brontekst bewaart de private inhoudsrepository 23 eerdere versies en hun controlesommen onder `intern/originelen-leesversies-2026-11-29/`. De 45 dorpspagina’s en 50 stukken zijn na de import uit het CMS gecontroleerd. De nagekeken lokale bestanden gaan via de private inhoudsrepository naar GitHub Pages.

De homepagekaarten voor komende activiteiten tonen een opgegeven einduur en het beeld van de activiteit rechts van de tekst. De compacte en de volledige dorpsagenda gebruiken dezelfde tijdnotatie. In de browsertest staat het beeld rechts bij 320, 390 en 1440 px, ook bij de statische desktopweergave zonder JavaScript. De bovenruimte voor de sectietitel bedraagt 28 tot 56 px bij deze schermbreedten.

## Paginabeelden en redactionele beeldwerkwijze

De publieke subpagina’s krijgen een brede beeldkop direct onder de navigatie. Een eigen beeld uit het CMS krijgt voorrang op het beeld van de rubriek. Het beheer gebruikt het vaste [stijlblad en de tekenopdracht](beeldtaal/LEESMIJ.md). Voor de twee kamers en de andere pastorijbeelden, de nieuwe tuinreeks en de A4-affiche worden de afgestemde webbestanden hergebruikt. De zoekpagina heet **Inhoud van de website**.

De zachte overgangen in de voettekening zijn gemonteerd uit dezelfde drie getekende panelen. De private inhoudsrepository bewaart ze onder `intern/beeldvorming/voettekening/`; de [montagecode](../scripts/beeldtaal/monteer_voettekening.py) maakt de desktop- en mobiele uitvoer. De drie tuinbeelden, de vier nieuwe paginakoppen en hun werkwijze staan bij [Beeldtaal](beeldtaal/LEESMIJ.md).

**29 november 2026 · bestaande beelden.** Bij de visuele inventaris zijn alle 209 inhoudspagina’s van de voorafgaande publieke versie gecontroleerd. De redactie bewaart de bronbestanden van de vier herwerkte dossierbeelden en de 23 vervangen of ongebruikte webbestanden in het private beeldarchief. De gidsvoorbeelden en de twee redactionele oefeningen gebruiken de tekenstijl van de site. [Inventaris en keuzes](beeldtaal/BEELDINVENTARIS.md)

## 29 november 2026 · elke subpagina een eigen hoofdbeeld

De 48 foto's uit de nieuwe dorpsreeks zijn als huisstijlillustraties verwerkt. De startpagina bevat een CMS-bewerkbare carrousel. De 44 aanzichten die het best bij een subpagina passen, hebben ook een eigen plek als hoofdbeeld. De andere vier komen in de carrousel aan bod. De Bleydenbergschool heeft leesbare dakletters en een vrije oprit.

Voor de dossiers en verslagen zijn 58 eigen thematische prenten gemaakt. De 64 begrotingsdelen hebben een eigen gegevensvisualisatie met een mobiele uitvoering. Ieder van de 30 historische verenigingsprofielen en beide voorbeelden kreeg een aparte kop. Een zelfgekozen foto uit een verenigingsprofiel houdt voorrang. De inventaris van eerder gebruikte beelden en hun behandeling staat in [Beeldinventaris](beeldtaal/BEELDINVENTARIS.md).

De controle `node scripts/controleer-paginakoppen.mjs dist` vergelijkt na de bouw de inhoud van de beeldbestanden. De 208 publieke subpagina’s gaven 207 verschillende hoofdbeelden; de twee Dorpscafé-ingangen tonen hetzelfde evenement. Voor deze publicatie slaagden 37 tests en de breedtecontrole op alle 208 pagina’s bij 320, 390 en 1440 px. De carrousel is ook bij 768 px getoetst op bediening, openen, sluiten en horizontale overloop.

## 29 november 2026 · Privacy in Websitebeheer

De bestaande privacytekst staat in een vast redactie-item. De lokale Pages-bouw en 37 tests slagen. In Chrome is een proefwijziging opgeslagen en opnieuw geopend in de CMS-zandbak. Ook de publieke pagina en haar links zijn met het Pages-basispad gecontroleerd. De inhoudsimport is getest met en zonder privacybestand in de bron. Bij oudere inhoudscommits gebruikt de bouw de gebundelde tekst. Voor de uitrol van de proefsite is `redactie/vaste-paginas/privacy.json` in de afgeschermde inhoudsrepository geplaatst. Na de Pages-bouw controleert de technische beheerder de online ingang. Een proefredacteur kan daarna de werking met een persoonlijk account toetsen.
