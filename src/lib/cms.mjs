import dorpsreeks from '../data/dorpsreeks.json' with { type: 'json' };

const veld = (name, label, widget = 'string', extra = {}) => ({ name, label, widget, ...extra });
const keuze = (name, label, opties, standaard) => veld(name, label, 'select', {
  options: opties.map(([value, label]) => ({ value, label })),
  default: standaard,
});
const datum = (name, label, required = true) => veld(name, label, 'datetime', {
  type: 'date', format: 'YYYY-MM-DD', required,
});
const relatie = (name, label, collection) => veld(name, label, 'relation', {
  collection, search_fields: ['titel'], value_field: '{{slug}}', display_fields: ['titel'],
});
const beeldhulp = 'Teken vanaf de originele foto met het vaste [stijlblad en de tekenopdracht](https://github.com/3012WD/websiteproef/blob/main/docs/beeldtaal/LEESMIJ.md). Vergelijk de arcering, het groen en de kleur van het papier op de uiteindelijke beeldmaat.';
const beeld = (name = 'beeld', required = false) => veld(name, 'Afbeelding', 'object', {
  required,
  fields: [veld('bestand', 'Bestand', 'image', { hint: beeldhulp }), veld('alt', 'Alternatieve tekst')],
});
const groep = relatie('werkgroep', 'Werkgroep', 'werkgroepen');
const sectie = (name, label, fields) => veld(name, label, 'object', { fields });
const verhaal = veld('blokken', 'Inhoudsblokken', 'list', {
  required: false, typeKey: 'type',
  types: [
    sectie('tekst', 'Tekst', [veld('titel', 'Tussenkop', 'string', { required: false }), veld('tekst', 'Tekst', 'text')]),
    sectie('beeld', 'Afbeelding', [beeld('beeld', true), veld('bijschrift', 'Bijschrift', 'string', { required: false }),
      veld('opAffiche', 'Als tweede beeld op de dorpscafé-affiche', 'boolean', { required:false, default:false })]),
    sectie('citaat', 'Citaat', [veld('tekst', 'Citaat', 'text'), veld('naam', 'Bron', 'string', { required: false })]),
    sectie('oproep', 'Oproep', [veld('tekst', 'Uitnodiging', 'text'), groep]),
  ],
});
const paginavelden = [veld('oefening', 'Oefeninhoud', 'boolean', { default: false, required: false,
  hint: 'Alleen voor de redactieproef. Oefeningen verschijnen niet op de publieke website.' }), veld('titel', 'Titel'), veld('intro', 'Inleiding', 'text'), beeld()];
const uitsnede = keuze('uitsnede', 'Foto-uitsnede', [['breed', 'Breed'], ['compact', 'Compact']], 'breed');
const kaarten = (min) => veld('kaarten', 'Kaarten', 'list', {
  typeKey: 'soort', min, max: 3, required: min > 0, types: [
    sectie('dorpspagina', 'Bestaande dorpspagina', [relatie('pagina', 'Dorpspagina', 'dorp'), uitsnede]),
    sectie('activiteit', 'Activiteit', [relatie('pagina', 'Activiteit', 'activiteiten'), uitsnede]),
    sectie('dossier', 'Dossier', [relatie('pagina', 'Dossier', 'dossiers'), uitsnede]),
    sectie('werkgroep', 'Werkgroep', [relatie('pagina', 'Werkgroep', 'werkgroepen'), uitsnede]),
  ],
});
const rijen = veld('rijen', 'Rijen met artikels', 'list', { min: 1, fields: [
  keuze('indeling', 'Indeling', [['gelijk', 'Gelijke breedte'], ['beeld-naast', 'Eén kaart met foto naast tekst'], ['kaart-breed', 'Eerste kaart breder']], 'gelijk'),
  kaarten(1),
] });
const startpagina = veld('blokken', 'Volgorde van de startpagina', 'list', {
  hint: 'Voeg blokken toe of versleep ze. Zet de affiche op de eerste plaats om ze bovenaan te tonen.',
  min: 1, typeKey: 'type',
  types: [
    sectie('beeldheader', 'Beeldheader', []),
    sectie('agenda', 'Dorpsagenda en dorpsdossiers', []),
    sectie('uitgelicht', 'Uit het dorp', [kaarten(0)]),
    sectie('affiche', 'Affiche', [relatie('activiteit', 'Activiteit', 'activiteiten'), veld('bijschrift', 'Bijschrift'), datum('vanaf', 'Zichtbaar vanaf', false), datum('totEnMet', 'Zichtbaar tot en met', false)]),
    sectie('artikels', 'Uitgelichte artikels', [veld('titel', 'Titel'), rijen]),
    sectie('beeldreeks', 'Carrousel met dorpsbeelden', [
      veld('titel', 'Titel', 'string', { default: 'Wilsele-Dorp in beeld' }),
      veld('beelden', 'Beelden in volgorde', 'list', {
        min: 1,
        hint: 'Kies beelden uit het dorpsarchief. Versleep een beeld om de volgorde te wijzigen.',
        field: keuze('beeld', 'Dorpsbeeld', dorpsreeks.map(beeld => [beeld.id, beeld.titel]), dorpsreeks[0].id),
      }),
    ]),
    sectie('werkgroepen', 'Werkgroepen', []),
    sectie('dorpsgids', 'Verenigingen en ondernemers', []),
    sectie('nieuwsbrief', 'Nieuwsbrief', []),
  ],
});

const verzameling = (name, label, fields) => ({
  name, label, label_singular: label.replace(/en$/, ''), folder: 'redactie/' + name,
  create: true, extension: 'json', format: 'json', slug: '{{slug}}',
  identifier_field: 'titel', summary: '{{titel}}', fields,
});

export function cmsConfiguratie({ backend, site }) {
  const interneRedactie = backend.name === 'github' && backend.auth_type === 'additions' &&
    backend.repo?.toLowerCase() === '3012wd/websiteproef-inhoud';
  return {
    load_config_file: false, backend, site_url: site, display_url: site,
    locale: 'nl', publish_mode: 'simple', media_folder: 'public/media', public_folder: '/media',
    collections: [
      { name: 'start', label: 'Startpagina', files: [
        { name: 'hoofdpagina', label: 'Hoofdpagina', file: 'redactie/start/hoofdpagina.json', format: 'json', fields: [
          { ...beeld('eigenDorpsbeeld'), label: 'Vervangende dorpscollage', hint: 'Voeg een vrijgegeven beeld en de beeldbeschrijving toe. Laat leeg om de vaste dorpscollage te gebruiken.' },
          { ...beeld('eigenDorpsbeeldMobiel'), label: 'Mobiele uitsnede van de eigen collage', hint: 'Zonder mobiele uitsnede gebruikt de telefoon dezelfde eigen collage.' },
          veld('heroVideo', 'Eigen openingsfilm', 'file', { required: false, choose_url: false, accept: 'video/mp4,video/webm', hint: 'Een eigen MP4 of WebM van maximaal 24 MB. De collage is ook het stilstaande beeld.' }),
          keuze('logostrook', 'Logo’s van ondernemers', [['verborgen', 'Verborgen'], ['stil', 'Stilstaand'], ['bewegend', 'Bewegend']], 'verborgen'),
          startpagina,
        ] },
      ] },
      { name: 'vaste-paginas', label: 'Vaste pagina’s', files: [
        { name: 'privacy', label: 'Privacy', file: 'redactie/vaste-paginas/privacy.json', format: 'json', fields: [
          veld('titel', 'Titel'), veld('inhoud', 'Inhoud', 'markdown'),
        ] },
      ] },
      { ...verzameling('dorp', 'Bestaande dorpspagina’s', [
        veld('titel', 'Titel'), veld('oudpad', 'Oorspronkelijk pad', 'hidden'), beeld('beeld'), veld('inhoud', 'Inhoud', 'markdown'),
        veld('galerij','Getekende beelden','list',{required:false,fields:[veld('bestand','Tekening','image',{hint:beeldhulp}),veld('alt','Alternatieve tekst'),veld('bijschrift','Bijschrift','string',{required:false})]}),
      ]), create: false, delete: false },
      ...(interneRedactie ? [{ ...verzameling('privaat-dorp', 'Intern dorpsarchief', [
        veld('titel', 'Titel'), veld('oudpad', 'Oorspronkelijk pad', 'hidden'), veld('inhoud', 'Afgeschermde inhoud', 'markdown'),
        veld('beelden', 'Interne beelden', 'list', { required:false, fields:[veld('bestand','Beeld','image'),veld('beschrijving','Beschrijving')] }),
        veld('bronnen', 'Oorspronkelijke insluitingen', 'list', { required:false, fields:[veld('titel','Titel'),veld('soort','Soort'),veld('url','Interne bronverwijzing')] }),
      ]), media_folder: '/intern/beeld', public_folder: '/intern/beeld', create: false, delete: false }] : []),
      { ...verzameling('stukken', 'Dossierstukken en verslagen', [veld('titel', 'Titel'), veld('rubriek', 'Rubriek'), veld('houder', 'Bijbehorende dorpspagina', 'hidden'), beeld(), veld('inhoud', 'Leesversie', 'markdown')]), create: false, delete: false },
      verzameling('nieuwsbrieven', 'Nieuwsbriefarchief', [
        veld('titel', 'Titel'), datum('datum', 'Editiedatum'), veld('inhoud', 'Gecontroleerde publieksversie', 'markdown'),
      ]),
      verzameling('activiteiten', 'Activiteiten', [...paginavelden, datum('datum', 'Datum'),
        veld('aanvang', 'Aanvang (uu:mm)'), veld('einde', 'Einde (uu:mm)', 'string', { required: false }), veld('locatie', 'Locatie'),
        veld('toegang', 'Toegang of prijs', 'string', { required:false }),
        veld('programma', 'Programma', 'list', { required:false, field:veld('onderdeel','Onderdeel') }),
        keuze('status', 'Status', [['gepland', 'Gepland'], ['verplaatst', 'Verplaatst'], ['afgelast', 'Afgelast']], 'gepland'),
        groep, verhaal,
      ]),
      verzameling('dossiers', 'Dorpsdossiers', [...paginavelden, datum('datum', 'Datum'),
        veld('status', 'Status'), veld('indeling', 'Paginavorm', 'hidden', { default: 'breed' }),
        groep, verhaal,
      ]),
      verzameling('werkgroepen', 'Werkgroepen', [...paginavelden, veld('thema', 'Thema'), verhaal]),
    ],
  };
}
