# Dorpscafé op 20 december 2026

De agenda, de knop op de startpagina, de gebeurtenispagina, de kalenderdownload, de A4-affiche en het webbeeld gebruiken [het evenementrecord](../../redactie/activiteiten/dorpscafe-2026.json). Een redacteur opent **Activiteiten → Dorpscafé**. Programmaonderdelen, toegangsprijs, tijd, locatie, uitnodiging en afbeeldingen zijn apart bewerkbaar. De datum en uren zijn lokaal voor Wilsele.

Het openingsbeeld is de eerste affiche-illustratie. Vink bij precies één afbeelding in de galerij **Als tweede beeld op de dorpscafé-affiche** aan. In deze editie is dit de petanquebaan. De zeven tekeningen van het interieur zijn gebaseerd op de opnamen die de vereniging aanleverde uit het gesprek met Peter Vansina. De achtste tekening toont de echte petanquebaan. Op de werkkopieën is alleen de belichting en kleur aangepast vóór de getekende omzetting. Gezichten zijn in de tekening onherkenbaar. De oorspronkelijke opnamen blijven buiten de publieke opslag.

## Drukwerk maken

Gebruik Python 3.12 en voer vanuit de projectmap na het ophalen van de actuele redactie-inhoud uit:

```sh
python -m pip install -r scripts/drukwerk/requirements.txt
python scripts/drukwerk/dorpscafe.py
```

De uitvoer staat in [public/affiches/dorpscafe-2026](../../public/affiches/dorpscafe-2026/). Druk `dorpscafe-a4.pdf` op werkelijke grootte af. De evenementpagina toont de affiche als aanklikbare verkleining. `dorpscafe-web.png` is een versie van 1500 pixels breed voor schermen. De A4-pdf bevat doorzoekbare tekst, ingebedde lettertypen en een vector-QR met vrije rand.

De QR opent [Dorpscafé 2026 op het bestaande domein](https://www.3012wd.be/dorpscafe-2026). De verenigingsaccount publiceerde daar op 29 november 2026 een verborgen landingspagina met datum, tijd, plaats en een knop naar de [nieuwe evenementpagina](https://3012wd.github.io/websiteproef/agenda/dorpscafe-2026/). Dit was de enige wijziging in het Google Sites-publicatieoverzicht. De QR-ingang en de evenementpagina gaven zonder account HTTP 200. De knop is in Chrome getest. De QR-code werd onafhankelijk uit de A4-pdf en het webbeeld gelezen. Scan vóór verspreiding ook een fysieke proefdruk met een telefoon.
