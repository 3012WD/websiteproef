import { spawnSync } from 'node:child_process';
import { appendFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const worker = 'https://3012wd-redactieproef.rafloyens.workers.dev';
const github = 'https://api.github.com';
const herkomst = 'https://3012wd.github.io';
const repository = '3012WD/websiteproef-inhoud';
const gebruiker = 'pages-lezer';
const kijkrechten = ['contents', 'metadata', 'pull_requests', 'statuses'];

function maskeer(waarde) {
  if (typeof waarde !== 'string' || !waarde || /[\r\n]/.test(waarde)) throw new Error('Ongeldig toegangsbewijs.');
  if (process.env.GITHUB_ACTIONS === 'true') process.stdout.write('::add-mask::' + waarde + '\n');
  return waarde;
}

async function json(dienst, route, { token, body, method = body ? 'POST' : 'GET' } = {}) {
  const headers = dienst === github
    ? { Accept:'application/vnd.github+json', 'X-GitHub-Api-Version':'2022-11-28', 'User-Agent':'3012WD-Pages' }
    : { 'Content-Type':'application/json', Origin:herkomst };
  if (token) headers.Authorization = 'Bearer ' + token;
  const resultaat = await fetch(dienst + route, { method, headers, body:body ? JSON.stringify(body) : undefined,
    redirect:'error', signal:AbortSignal.timeout(30000) });
  if (!resultaat.ok) throw new Error('De dienst weigerde ' + route + ' (HTTP ' + resultaat.status + ').');
  return resultaat.json();
}

export async function metLeesrecht(prehash, werk) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(prehash ?? '')) throw new Error('Het bouwgeheim PAGES_LEZER_PREHASH ontbreekt of is ongeldig.');
  const inlog = await json(worker,'/v1/auth/sign-in',{body:{username:gebruiker, prehash:maskeer(prehash)}});
  const sessie = maskeer(inlog.session_token);
  try {
    const { user, git } = await json(worker,'/v1/auth/session',{token:sessie});
    const toegang = maskeer(git?.token);
    if (user.username !== gebruiker || user.role !== 'viewer' || user.must_change_password ||
      git.kind !== 'installation' || git.provider !== 'github' || git.repository.toLowerCase() !== repository.toLowerCase() ||
      git.permissions?.contents !== 'read' || !Object.entries(git.permissions).every(([naam, recht]) => kijkrechten.includes(naam) && recht === 'read') ||
      !(Date.parse(git.expires_at) > Date.now() && Date.parse(git.expires_at) <= Date.now() + 61 * 60000)) {
      throw new Error('De aangemelde lezer heeft een onverwachte rol, geldigheid of repositorytoegang.');
    }
    const lijst = await json(github, '/installation/repositories?per_page=2', {token:toegang});
    if (lijst.total_count !== 1 || lijst.repositories?.length !== 1 || lijst.repositories[0].full_name.toLowerCase() !== repository.toLowerCase()) {
      throw new Error('GitHub bevestigt niet dat het bewijsmiddel uitsluitend de verenigingsinhoud kan lezen.');
    }
    return await werk(toegang);
  } finally {
    const einde = await json(worker,'/v1/auth/sign-out',{token:sessie,method:'POST'});
    if (!einde.signed_out) throw new Error('De bouwsessie werd niet correct beëindigd.');
  }
}

function git(args, env = {}) {
  const resultaat = spawnSync('git', args, { env:{ ...process.env, ...env }, encoding:'utf8', stdio:['ignore','pipe','pipe'],
    timeout:240000, maxBuffer:4*1024*1024 });
  // De Git-fouttekst kan een authenticatieheader bevatten wanneer de runner debuguitvoer heeft ingeschakeld.
  if (resultaat.error || resultaat.status !== 0) throw new Error('Ophalen of controleren van de inhoudsversie is mislukt.');
  return resultaat.stdout.trim();
}

async function haalInhoud() {
  if (process.env.CMS_INHOUD_REPO !== repository || process.env.CMS_ADDITIONS_URL !== worker) throw new Error('Onverwachte repository of Sveltia-URL in de bouwinstellingen.');
  const gevraagd = process.env.INHOUDSCOMMIT || '';
  if (gevraagd && !/^[a-f0-9]{40}$/.test(gevraagd)) throw new Error('Geef een volledige inhoudscommit op.');
  const prehash = process.env.PAGES_LEZER_PREHASH;
  delete process.env.PAGES_LEZER_PREHASH;
  await metLeesrecht(prehash, async token => {
    const basic = maskeer(Buffer.from('x-access-token:' + token).toString('base64'));
    const url = 'https://github.com/' + repository + '.git';
    git(['clone','--no-checkout','--single-branch','--branch','main',url,'.cms-inhoud'], {
      GIT_TERMINAL_PROMPT:'0', GIT_CONFIG_COUNT:'3',
      GIT_CONFIG_KEY_0:'http.' + url + '.extraHeader', GIT_CONFIG_VALUE_0:'Authorization: Basic ' + basic,
      GIT_CONFIG_KEY_1:'http.followRedirects', GIT_CONFIG_VALUE_1:'false',
      GIT_CONFIG_KEY_2:'credential.helper', GIT_CONFIG_VALUE_2:'',
    });
  });
  const sha = gevraagd || git(['-C','.cms-inhoud','rev-parse','refs/remotes/origin/main']);
  git(['-C','.cms-inhoud','merge-base','--is-ancestor',sha,'origin/main']);
  git(['-C','.cms-inhoud','checkout','--detach',sha]);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, 'Inhoudscommit: ' + sha + '\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  haalInhoud().catch(fout => { console.error(fout.message); process.exitCode = 1; });
}
