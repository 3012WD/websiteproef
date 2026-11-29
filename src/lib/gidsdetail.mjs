import { profielHtml } from './gidsweergave.mjs';
import { api, portaalPad, proefLink } from './portaal-publiek.mjs';
import { fotoUrl } from './profiel-links.mjs';
import { lokaalBeeld } from './profiel-formulier.mjs';
export function tekenProfiel(root, p, alle, bron = false) {
  const fotos = (p.fotos || []).map((f) => ({
    ...f,
    url: api ? fotoUrl(f.id) : lokaalBeeld(f.id, false),
    klein: api ? fotoUrl(f.id, true) : lokaalBeeld(f.id, true),
  }));
  const activiteiten = alle
    .filter((r) => r.soort === 'activiteit' && r.organisatie === p.id)
    .sort((a, b) => a.datum.localeCompare(b.datum))
    .map((r) => ({ ...r, url: proefLink(portaalPad('buurtbijdrage/?id=' + r.id)) }));
  const claim = proefLink(portaalPad('buurtportaal/?actie=claim&profiel=' + p.id));
  root.innerHTML = profielHtml(p, { fotos, activiteiten, claim, bron });
  document.title = p.titel + ' · 3012WD';
}
