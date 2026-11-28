import MarkdownIt from 'markdown-it';

// Brontekst en redactietekst delen één weergave. HTML en externe afbeeldingen
// horen niet bij het gecontroleerde tekstarchief.
export function maakDorpsweergave(basis = '/') {
  const lokaal = basis.replace(/\/$/, '');
  const markdown = new MarkdownIt({ html: false, linkify: false, typographer: false });
  markdown.disable('image');
  markdown.validateLink = (waarde) => {
    if (/^mailto:3012wd@gmail\.com(?:\?subject=[^&]*)?$/i.test(waarde)) return true;
    if (/^\/(?!\/)/.test(waarde)) return !/[\\\u0000-\u001f]/.test(waarde);
    if (waarde.startsWith('#')) return true;
    try {
      const url = new URL(waarde);
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
    } catch { return false; }
  };
  markdown.renderer.rules.link_open = (tokens, index, opties, omgeving, renderer) => {
    const token = tokens[index];
    const href = token.attrGet('href');
    if (href?.startsWith('/')) token.attrSet('href', lokaal + href);
    return renderer.renderToken(tokens, index, opties);
  };
  return (tekst) => markdown.render(tekst);
}
