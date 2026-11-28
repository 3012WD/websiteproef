# Nieuwsbriefproef binnen Google

De lokale tests voeren de stand-alone Apps Script-code uit met gesimuleerde Google-diensten. Ze controleren afgeschermde toegang, het quotum, één verzending per editie en adres en het overslaan van een eerdere onzekere verzending. Voor de echte afzender, ontvangst, bevestiging, afmelding en archivering is de Google-omgeving van de vzw nodig.

## Google

- Het officiële KBO-register vermeldt **vzw 3012WD**, **0692.715.701**, een actieve vereniging zonder winstoogmerk met zetel aan de Pastoor Legrandstraat 20, 3012 Leuven. De Google-aanvraag gebruikt `3012wd@gmail.com`. De bevoegde vertegenwoordiger controleert en dient de aanvraag zelf in. [KBO Public Search](https://kbopub.economie.fgov.be/kbopub/toonondernemingps.html?ondernemingsnummer=0692715701) · [Google voor non-profitorganisaties](https://support.google.com/nonprofits/answer/12016036?hl=nl)
- Na goedkeuring controleert een beheerder de gratis Workspace-editie, het verzendaccount en de bestaande DNS- en mailinstellingen. Test eerst met de twee afgesproken testadressen. Bewaar authentieke berichtkoppen en de archiefkopie afgeschermd in Google.
- Zet de scriptcode en het manifest in een afzonderlijk Apps Script-project onder het beoogde verenigingsaccount. Vul de eigenschappen `PROEFVERZENDERS`, `TESTADRESSEN`, `ARCHIEFADRES` en `PROEFEDITIE` daar in. Voeg privé-adressen uitsluitend aan de afgeschermde Google-omgeving toe. Laat eigenschappen en verzendrechten door een beheerder controleren voordat de eerste proef wordt gestart.
- De scriptproef controleert bij elke uitvoering het beschikbare dagquotum. Leg afzender, testmoment, quota, ontvangst per provider, antwoordadres en archiefresultaat vast. Tel een aflevering pas bij bevestigde ontvangst.
- Test het door Google gehoste bevestigings- en afmeldformulier apart met testadressen, inclusief een dubbele inschrijving, een reeds gebruikte link en afmelding vóór verzending. Dit openbare formulier vormt een afzonderlijke stap. Het bestaande formulier biedt de tijdelijke publieke route.

[Apps Script-limieten](https://developers.google.com/apps-script/guides/services/quotas)
