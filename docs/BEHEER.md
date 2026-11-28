# Beheer en overdracht

## Actuele stand

| Onderwerp | Stand op 28 november 2026 |
| --- | --- |
| Bestaande website | Publieke Google Site op `www.3012wd.be`. 57 items in de bewerkboom. Een volledige vergelijking met de gepubliceerde pagina’s en bestanden moet nog gebeuren. |
| Brontoegang | De juiste verenigingsaccount was zichtbaar in Chrome voor Sites, Drive, Google Photos, Gmail en Contacten. De Gmail-connector is gekoppeld aan een andere account en is voor dit verenigingsonderzoek niet gebruikt. Chrome-verbinding viel bij een latere controle weg. Nieuwe raadpleging begint met accountcontrole. |
| Ontwerp | Combinatie van geselecteerde onderdelen vastgelegd en als samengevoegde schets bewaard. De compacte header, finale plaatsillustraties en kaartlogo volgen in ontwerpbesprekingen. |
| Techniek | Eerste CMS-proef voorgesteld. Hosting, domein en accountinstellingen zijn nog zoals bij aanvang. De lokale projectmap bevat het plan en de beeldproeven. |
| Google | 348 actieve contacten volgens de vereniging. Gratis Workspace-toelating en Apps Script-quota van de verenigingsaccount zijn nog te toetsen. |
| DNS | Publieke controle toonde Cloudflare-nameservers en een strikt DMARC-beleid met `p=reject`, `sp=reject` en strikte uitlijning. Verifieer zone en eigenaar vóór wijzigingen. Leg de bestaande mailrecords en website-instellingen vast. |
| Volgende werkstap | Zet de geselecteerde startpagina als lokale responsieve proef op met fictieve gegevens. Regel in overleg twee vrijwillige testers en de bevoegde vzw-vertegenwoordiger voor de Google-toets. |

Er zijn in deze ronde geen accounts aangemaakt, geen mails verzonden en geen Google-, domein- of GitHub-instellingen gewijzigd. De ontwerpbeelden zijn planning en worden bij publicatie vervangen door gecontroleerde dorpsillustraties en een goedgekeurd logo.

## Rollen en toegang

| Rol | Praktische toegang |
| --- | --- |
| Webredacteur | Eigen CMS-account. Maakt activiteiten, nieuws, dossiers, fotobijdragen en publieke nieuwsbriefversies. Kan via het CMS publiceren. |
| Nieuwsbriefredacteur | Persoonlijke Google-account met toegang tot de afgesproken redactie-Drive en Google Docs-sjablonen. |
| Nieuwsbriefverzender | Minstens twee personen, met persoonlijke Workspace-login en serverzijdig toegekend recht om een proef en verzending te starten. De actieve lijst is beperkt toegankelijk. Export is een afzonderlijk beheerrecht. |
| Mailboxgedelegeerde | Toegang voor aangewezen personen via Gmail-delegatie. Kan mails lezen, sturen en verwijderen. Geef die rol alleen aan wie deze rechten nodig heeft. |
| Technisch beheerder | Twee personen voor GitHub-organisatie, Google Workspace en domeinbeheer waar de dienst dat ondersteunt. Houd een herstelroute per platform bij met bewaarde herstelcodes buiten de repo en afgeschermd per eigenaar. |
| Verzendidentiteit | Afzonderlijke verenigingsidentiteit voor de geautoriseerde Google-trigger, zonder gedeeld wachtwoord voor redacteurs. Leg beheerder, herautorisatie en vervanging vast. |

Google vermeldt maximaal tien gedelegeerden bij een persoonlijke Gmail-account. Gedelegeerden krijgen mailboxrechten. Drive, Contacten en Photos vragen eigen toegangsbeheer. Gebruik persoonlijke rechten per Drive-map en album. Bij vertrek trekt de beheerder elk platformrecht afzonderlijk in en controleert hij of er nog gedeelde links of triggers aangepast moeten worden. [Gmail-delegatie](https://support.google.com/mail/answer/138350?co=GENIE.Platform%3DDesktop&hl=nl)

## Dagelijks werken

- **Activiteit of bericht.** Log in op websitebeheer, open het juiste inhoudstype, vul de velden in, kies beeld en indeling, controleer de voorvertoning en publiceer. Controleer daarna de status van de build en open de publieke link. Voor een foutieve publicatie kies je de vorige versie of herstel je het betreffende inhoudscommit. Bij uitgelekte persoonsgegevens verwittig je onmiddellijk de technische beheerder. Een gewone omkering wist Git-geschiedenis niet.
- **Affiche.** Kies of de affiche in de uitgelichte rij of als breed blok verschijnt. Koppel ze aan de echte activiteit, geef datum en locatie ook in tekst en zet het blok op de gewenste positie. Controleer de zichtbaarheid en eindtijd in Europa/Brussel. Bekijk ook de mobiele versie.
- **Nieuwsbrief.** Voeg bijdragen samen in het Google Docs-sjabloon. Controleer de proef in het beheerscherm, kies de ontvangersgroep en start één verzending. Volg gepland, verzonden, overgeslagen, mislukt en te onderzoeken op. Controleer na afronding de archiefkopie in Gmail en publiceer de nagekeken webversie.
- **Drive en Photos.** Deel werkmappen met persoonlijke accounts. Bewaar oude bronnen op hun oorspronkelijke locatie zolang de vereniging geen overdracht beslist. Hou fotoalbums per activiteit in Photos. Voeg aan de website alleen goedgekeurde webkopieën toe. Google Photos Picker kan later handmatige selectie ondersteunen. De Library API geeft geen algemene toegang tot bestaande albums van de vereniging. [Google Photos API-wijzigingen](https://developers.google.com/photos/support/updates)

## Herstel en continuïteit

- Test met twee beheerders een volledige herstelketen. Bewaar per dienst de eigenaars, herstelprocedure en verwijzing naar geheimen in beperkte Google Drive-opslag. Houd die interne verwijzingen bij via een actuele lijst zonder geheimen in de repo.
- In GitHub wijst een geslaagde publicatie naar de precieze inhoudscommit. Bewaar de vorige geslaagde publicatie en de huidige Google Site. Noteer voor domeinherstel de DNS-records, canonieke host, verificatiestatus en testlinks. Wijzig website- en mailrecords als afzonderlijke onderdelen.
- Bij een onderbroken nieuwsbrief gaat de verzendwachtrij niet blind opnieuw van start. Een beheerder controleert de uitzonderingen alvorens individuele gevallen opnieuw aan te bieden. Bewaar een herstelkopie van het register met de status per contact. Oefen herstel zonder echte mail te versturen. Een trigger draait onder de maker en moet bij overdracht door de aangewezen identiteit opnieuw worden ingericht. [Installatietriggers](https://developers.google.com/apps-script/guides/triggers/installable)
- Leg bewaartermijnen en bevoegdheden voor auteurs, gasten en abonnees in de vereniging vast. Beperk het bewaarbeleid voor lijstgegevens en afmeldingen tot wat nodig is voor werking en bewijs. Het permanente editiearchief bevat de nieuwsbriefinhoud. Controleer of een afmelding bij toekomstige invoer gerespecteerd blijft. [Gegevensbeschermingsautoriteit](https://www.gegevensbeschermingsautoriteit.be/publications/checklist-direct-marketing.pdf)

## Bij de start van de uitvoeringsfase

1. Stel vast welke twee mensen het CMS en de nieuwsbriefproef testen en wie namens de vzw de gratis Google-aanvraag kan afhandelen.
2. Verzamel het bestaande kaartlogo in de hoogste kwaliteit en een kleine set plaatstekenreferenties uit Drive en Photos.
3. Vraag bij de proef gericht naar voorkeur voor de compacte of ruimere header, de gewenste artikelrijen en de eenvoudigste handeling om een affiche naar boven te zetten.
4. Leg de uitkomst per proef en eventuele alternatieven opnieuw aan de vereniging voor vóór een definitieve stackkeuze, beeldproductie, lijstinvoer of domeinomschakeling.
