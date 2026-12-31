// node tests/sauvegarde.js : la copie GitHub, les demandes des parents et l'ouverture sans réseau, avec un faux GitHub
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const RACINE = path.join(__dirname, '..'), TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml' };
let rate = 0;
const attends = ms => new Promise(f => setTimeout(f, ms));
const ok = (nom, v, ...plus) => { console.log(v ? 'ok ' : 'KO ', nom, ...(v ? [] : plus)); if (!v) rate++; };
// Chaque essai a son serveur, son faux dépôt D et ses pages
async function monde(b, D = {}) {
  const m = { D, muet: false };
  const serveur = http.createServer((q, r) => {
    if (m.muet) return;
    if (q.url === '/vide') return r.writeHead(200, { 'content-type': 'text/html' }).end();
    const f = path.join(RACINE, decodeURI(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); });
  });
  await new Promise(f => serveur.listen(0, f));
  m.page = async (chemin, stock, sw = 'block') => {
    const c = await b.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: sw });
    await c.route('https://api.github.com/**', async r => {
      const q = r.request(), n = q.url().split('/contents/')[1], h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
      if (D.muet) return; // jamais de réponse
      if (D.coupe) return r.abort();
      if (q.method() === 'PUT') {
        D[n] = Buffer.from(q.postDataJSON().content, 'base64').toString();
        if (D.perdue) { D.perdue = false; return r.abort(); } // bien reçu, réponse perdue
        return r.fulfill({ status: 200, headers: h, body: '{}' });
      }
      if (!D[n]) return r.fulfill({ status: 404, headers: h, body: '{}' });
      r.fulfill({ status: 200, headers: h, body: /raw/.test(q.headers().accept) ? D[n] : JSON.stringify({ sha: 'x', content: Buffer.from(D[n]).toString('base64') }) });
    });
    const p = await c.newPage(), url = `http://localhost:${serveur.address().port}/`;
    p.on('pageerror', e => ok('aucune erreur', false, e.message));
    await p.goto(url + 'vide');
    await p.evaluate(s => Object.entries(s).forEach(([k, v]) => { localStorage[k] = JSON.stringify(v); }), stock);
    await p.goto(url + chemin); await attends(500);
    return p;
  };
  return m;
}
const jour = () => new Date().toLocaleDateString('sv');
const partie = (n, maj) => ({ nom: 'Test', av: 1, code: '1234', log: Array.from({ length: n }, (_, i) => ({ id: Date.now() - 9e6 + i, j: jour(), a: 0, m: 10, r: 0, x: 450, ami: 'piquoti' })), lus: ['x'], duels: [], remis: [], ami: 'piquoti', boosters: [], minis: [], mots: [], max: 450, v: 7, pas: 1680, cours: [], ordres: [], maj });
const cle = (plus = {}) => ({ depot: 'a/b', cle: 'github_pat_test', etat: '', b: 1, ...plus });
const copie = D => JSON.parse(D['gardiens.json']);
const depot = (n, maj) => ({ 'gardiens.json': JSON.stringify(partie(n, maj), null, 1) });
const ipad = (n, gh) => ({ gardiens8iles: partie(n, 1000), ...(gh && { 'gardiens8iles-gh': gh }) });
const reglage = p => p.evaluate(() => { parent(); github(); });
const appui = async (p, nom, ms = 900) => { await p.click(`.boite button:has-text("${nom}")`); await attends(ms); };
const envoi = async p => { await p.evaluate(() => sauver()); await attends(3600); };
const nb = p => p.evaluate(() => S.log.length);

const essais = {
  async envoi(b) {
    const m = await monde(b, depot(1, 1000)), D = m.D, p = await m.page('', ipad(2, cle({ vu: 1000 })));
    await envoi(p);
    ok('un envoi normal passe', copie(D).log.length === 2); ok('sans le code des parents', copie(D).code === '');
    await p.evaluate(() => S.log.pop()); await envoi(p);
    ok('le suivant aussi', copie(D).log.length === 1);
  },
  async export(b) {
    const m = await monde(b), p = await m.page('', ipad(2));
    const f = await p.evaluate(async () => { let t; navigator.canShare = () => true; navigator.share = async d => { t = await d.files[0].text(); }; await exporter(); return t; });
    ok('l’export contient la partie, pas le code parental', JSON.parse(f).log.length === 2 && JSON.parse(f).code === '' && !f.includes('1234'));
    ok('le restaurer garde le code de l’iPad', await p.evaluate(f => { charger(f); return S.code; }, f) === '1234');
  },
  async retour(b) {
    const m = await monde(b, depot(6, 5000)), D = m.D, p = await m.page('', ipad(1, cle({ vu: 1000 })));
    await envoi(p);
    ok('un iPad revenu en arrière n’écrase pas la copie', copie(D).log.length === 6); ok('et le dit', await p.evaluate(() => GH.ko && /plus récente/.test(GH.etat)));
    await reglage(p); await appui(p, 'Enregistrer');
    ok('Enregistrer demande d’abord', copie(D).log.length === 6 && /plus récente/.test(await p.textContent('#ghm')), await p.textContent('#ghm'));
    await appui(p, 'Récupérer une partie'); ok('Récupérer demande aussi', await nb(p) === 1);
    await appui(p, 'Récupérer une partie'); ok('puis récupère', await nb(p) === 6);
    await p.evaluate(() => S.log.pop()); await envoi(p); ok('et la copie repart', copie(D).log.length === 5);
  },
  async remplace(b) {
    const m = await monde(b, depot(6, 5000)), p = await m.page('', ipad(1, cle({ vu: 1000 })));
    await reglage(p); await appui(p, 'Enregistrer'); await appui(p, 'Enregistrer');
    ok('Enregistrer deux fois remplace la copie', copie(m.D).log.length === 1);
  },
  async fermer(b) {
    const m = await monde(b, depot(6, 5000));
    let p = await m.page('', ipad(1, cle({ vu: 1000, du: true })));
    await reglage(p); await appui(p, 'Récupérer une partie'); await reglage(p); await appui(p, 'Récupérer une partie');
    ok('après Fermer, Récupérer redemande un second appui', await nb(p) === 1, 'activités sur l’iPad :', await nb(p));
    p = await m.page('', ipad(1, cle({ vu: 1000 })));
    await reglage(p); await appui(p, 'Enregistrer'); await reglage(p); await appui(p, 'Enregistrer');
    ok('après Fermer, Enregistrer redemande un second appui', copie(m.D).log.length === 6, 'activités dans la copie :', copie(m.D).log.length);
  },
  async premiere(b) {
    const m = await monde(b, depot(6, 5000)), D = m.D, p = await m.page('', ipad(1));
    await reglage(p); await p.fill('#ghd', 'a/b'); await p.fill('#ghk', 'github_pat_test'); await appui(p, 'Relier cet iPad');
    ok('premier lien sur un dépôt plein : la copie reste, et le dit', copie(D).log.length === 6 && /déjà la partie/.test(await p.textContent('#ghm')) && await p.evaluate(() => !GH.cle));
    await appui(p, 'Relier cet iPad'); ok('un second appui la remplace', copie(D).log.length === 1 && await p.evaluate(() => !!GH.cle));
  },
  async ancien(b) {
    const m = await monde(b, depot(1, 5000)), p = await m.page('', ipad(2, cle()));
    await envoi(p);
    ok('ancien iPad sans GH.vu : l’envoi passe', copie(m.D).log.length === 2 && await p.evaluate(() => !GH.ko && GH.vu > 5000));
  },
  async perdue(b) {
    const m = await monde(b, depot(1, 1000)), D = m.D, p = await m.page('', ipad(2, cle({ vu: 1000 })));
    D.perdue = true; await envoi(p);
    ok('réponse perdue : la copie est bien arrivée et l’iPad la croit partie en échec', copie(D).log.length === 2 && await p.evaluate(() => GH.ko));
    await p.evaluate(() => S.log.pop()); await envoi(p);
    ok('l’envoi suivant passe', copie(D).log.length === 1, await p.evaluate(() => GH.etat));
  },
  async perdueEnregistrer(b) {
    const m = await monde(b, depot(1, 1000)), D = m.D, p = await m.page('', ipad(1, cle({ vu: 1000 })));
    D.coupe = true; await p.evaluate(() => S.log.push({ ...S.log[0], id: S.log[0].id + 1 })); await envoi(p); D.coupe = false;
    D.perdue = true; await reglage(p); await appui(p, 'Enregistrer');
    ok('« Enregistrer », réponse perdue : la copie est bien arrivée', copie(D).log.length === 2);
    await p.evaluate(() => { parent(); S.log.pop(); }); await envoi(p);
    ok('après « Enregistrer » à réponse perdue, l’envoi suivant passe', copie(D).log.length === 1, await p.evaluate(() => GH.etat));
  },
  async muette(b) {
    const m = await monde(b, depot(1, 1000)), D = m.D, p = await m.page('', ipad(2, cle({ vu: 1000 })));
    D.muet = true; await envoi(p); await attends(31000);
    ok('requête muette : abandonnée et signalée', await p.evaluate(() => GH.ko && !ghCours && /réseau/.test(GH.etat)), await p.evaluate(() => GH.etat));
    D.muet = false; await envoi(p); ok('puis l’envoi suivant passe', copie(D).log.length === 2);
  },
  async coupure(b) {
    const m = await monde(b, { ...depot(1, 1000), coupe: true }), D = m.D, p = await m.page('', ipad(4, cle({ vu: 1000 })));
    await envoi(p); D.coupe = false;
    await reglage(p); await appui(p, 'Récupérer une partie');
    ok('ce qui n’est pas envoyé n’est pas effacé d’un seul appui', await nb(p) === 4);
    await p.evaluate(() => dispatchEvent(new Event('online'))); await attends(900); ok('et part au retour du réseau', copie(D).log.length === 4);
  },
  async demandes(b) {
    const m = await monde(b), p = await m.page('', ipad(1, cle()));
    const enfant = async s => { await p.evaluate(s => { noteExo(7, s, jour()); carte(); }, s); await attends(3600); };
    const recoit = async () => { await p.evaluate(() => { carte(); return lireOrdres(1); }); await attends(300); };
    const exo = () => p.evaluate(() => S.log.find(e => e.o === 'exos'));
    await enfant(600);
    const t = await m.page('parents/', { 'gardiens8iles-parents': { depot: 'a/b', cle: 'github_pat_test' } });
    const vu = async () => { await t.evaluate(() => actualiser()); return t.evaluate(() => journal().find(e => e.o === 'exos').id); };
    // Le téléphone agit, puis l'enfant en refait avant que l'iPad lise la demande
    let id = await vu();
    await p.evaluate(() => exos('etire', 'tous', 'carte()'));
    await t.evaluate(id => corrige(id, 5), id); await attends(600);
    await p.evaluate(() => noteExo(7, 120, jour())); await recoit();
    ok('une durée corrigée arrive, même si elle a refait des exercices ensuite', (await exo())?.m === 5, (await exo())?.m);
    await enfant(60); id = await vu();
    await p.evaluate(() => exos('etire', 'tous', 'carte()'));
    await t.evaluate(id => retire(id), id); await attends(600);
    await p.evaluate(() => noteExo(7, 120, jour())); await recoit();
    ok('un retrait aussi', !await exo() && await nb(p) === 1);
    // L'écran du téléphone date d'avant les derniers exercices, déjà envoyés
    await enfant(600); id = await vu(); await enfant(120);
    await t.evaluate(id => corrige(id, 5), id); await attends(600); await recoit();
    ok('écran du téléphone en retard : la correction arrive quand même', (await exo()).m === 5, (await exo()).m);
    id = await vu(); await enfant(120);
    await t.evaluate(id => retire(id), id); await attends(600); await recoit();
    ok('écran du téléphone en retard : le retrait arrive quand même', !await exo(), (await exo())?.m);
  },
  async points(b) {
    const m = await monde(b), p = await m.page('', ipad(1)), t = await m.page('parents/', { 'gardiens8iles-parents': { depot: 'a/b', cle: 'github_pat_test' } });
    for (const [max, attendu] of [[450, 44], [120, 120]]) {
      const [a, log, jeu] = await p.evaluate(([max, n]) => {
        const a = ACTIVITES.findIndex(x => x.effort === 3);
        S.max = max; S.log = Array.from({ length: n }, (_, i) => ({ id: i + 1, j: jour(), a, m: 20, r: -1, x: max, o: 'chrono' }));
        return [a, S.log, calcul().parJour[jour()]];
      }, [max, max < 450 ? 3 : 1]);
      const libre = await t.evaluate(([max, log, a]) => { P.S = { max, log }; return pointsDe(a, 999, log[0].j); }, [max, log, a]);
      ok(`au chrono, mêmes points dans le jeu et chez les parents (maximum ${max})`, jeu === attendu && libre === max - jeu, jeu, libre);
    }
  },
  async horsLigne(b) {
    const m = await monde(b), p = await m.page('', ipad(1), 'allow');
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 40000 }); await p.reload(); await attends(500);
    m.muet = true; const t = Date.now(); await p.reload({ waitUntil: 'domcontentloaded' });
    ok('réseau muet : le jeu s’ouvre en moins de 6 s', await p.evaluate(() => !!document.querySelector('#app').children.length) && Date.now() - t < 6000, Date.now() - t);
    m.muet = false; await p.context().setOffline(true); await p.reload(); ok('réseau coupé : le jeu s’ouvre', await p.evaluate(() => typeof carte === 'function'));
  }
};
(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(essais).map(([n, essai]) => essai(b).catch(e => ok(n, false, e.message.split('\n')[0]))));
  await b.close(); console.log(rate ? `${rate} échec(s)` : 'TOUT BON'); process.exit(rate ? 1 : 0);
})();
