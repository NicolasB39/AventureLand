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
// De mémoire : noter « m » minutes, et l'horloge qui avance
function memoire(p) {
  const texte = () => p.evaluate(() => app.textContent.replace(/\u00a0/g, ' '));
  const etat = async () => ({ n: await nb(p), q: /voyages dans le temps/.test(await texte()) });
  const note = async (m, plus = 0, a = 0) => { await p.evaluate(([m, plus, a]) => { entrees(); deja(); Object.assign(D, { a, m, r: 0 }, plus && { j: jour(-1) }); deja(); }, [m, plus, a]); await p.click('text=C’est fait !'); return etat(); };
  // L'horloge avance de « min » minutes
  const passe = min => p.evaluate(min => { const vrai = window.vraiNow ||= Date.now, d = window.saut = (window.saut || 0) + min * 6e4; Date.now = () => vrai() + d; }, min);
  return { texte, etat, note, passe };
}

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
  // Le chrono n'avance que sur son écran ou écran caché
  async chrono(b) {
    const m = await monde(b), p = await m.page('', ipad(1));
    const lance = () => p.evaluate(() => { S.muet = true; S.chrono = { a: 0, t: Date.now() - 6e5 }; sauver(); route(); });
    const ecoule = () => p.evaluate(() => Date.now() - S.chrono.t);
    const avance = async () => { const a = await ecoule(); await attends(2500); return await ecoule() - a; };
    const cache = v => p.evaluate(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v);
    await lance(); ok('il avance sur son écran', await avance() > 2000);
    await p.evaluate(() => carte()); ok('en pause sur la carte', await avance() < 1100);
    await p.evaluate(() => { test(0); defiVa(); }); ok('et pendant un record', await avance() < 1100);
    await p.evaluate(() => { X = { h: hote(), d: DEFIS[0] }; defiVa(); }); ok('et pendant un défi', await avance() < 1100);
    await p.evaluate(() => carte()); await cache(true); ok('il continue écran caché, même parti de la carte', await avance() > 2000);
    const garde = await p.evaluate(() => JSON.parse(localStorage.gardiens8iles).chrono.t);
    ok('le décalage est enregistré quand l’écran se cache', garde === await p.evaluate(() => S.chrono.t));
    await cache(false);
    // L'iPad endormi : le temps saute, les battements avec
    let a = await ecoule(); await memoire(p).passe(10); await attends(1500);
    ok('et après un long sommeil', await ecoule() - a > 6e5); await p.evaluate(() => { Date.now = vraiNow; });
    await lance(); await p.evaluate(() => carte()); await attends(1500);
    a = await p.evaluate(() => { const a = S.chrono.t; noteExo(7, 600, jour()); return S.chrono.t - a; });
    ok('les exercices ne sont pas décomptés deux fois', a === 0, a);
    await lance(); await p.evaluate(() => carte()); await cache(true); await cache(false);
    a = await ecoule(); await p.reload(); await attends(1500);
    const d = await ecoule() - a; ok('au rechargement : l’écran du chrono, et le temps est gardé', await p.$('#pincR') && d > 1000 && d < 4000, d);
  },
  // De mémoire, plus que son temps libre : Pincette demande, sans rien empêcher
  async question(b) {
    const m = await monde(b), p = await m.page('', ipad(0)), { etat, note, passe, texte } = memoire(p);
    await p.evaluate(() => { S.muet = true; S.log = []; });
    let r = await note(5); ok('la première du jour : pas de question', r.n === 1 && !r.q, r);
    await passe(6); r = await note(5); ok('assez de temps écoulé : pas de question', r.n === 2 && !r.q, r);
    r = await note(30, 1); ok('hier : pas de question', r.n === 3 && !r.q, r);
    await p.evaluate(() => { entrees(); oups(); }); await p.click('text=C’est corrigé'); r = await etat(); ok('une correction : pas de question', r.n === 3 && !r.q, r);
    r = await note(20); ok('moins de 90 s après une saisie de mémoire : pas de question', r.n === 4 && !r.q, r);
    await passe(2); r = await note(20); ok('plus de minutes que de temps : la question, rien de noté', r.n === 4 && r.q && /Escrime, 20 min[^]*(?<!\d)2 min libres18 min/.test(await texte()), r, await texte());
    await p.click('text=Oublie, je n’ai rien dit');
    ok('oublier : rien de noté, et la carte avec « Rien entendu »', await p.evaluate(() => S.log.length === 4) && /Rien entendu\. J’ai du sable dans les oreilles\./.test(await texte()));
    await note(20); await p.click('[aria-label=Retour]'); ok('retour : rien de perdu', await p.evaluate(() => S.log.length === 4 && D.m === 20 && D.a === 0 && D.r === 0));
    const avant = await p.evaluate(() => calcul().total); await p.click('text=C’est fait !'); await p.dblclick('button:has-text("C’était avant")');
    ok('c’était avant : une ligne, tous les points', await p.evaluate(a => S.log.length === 5 && calcul().total - a === 20 * EFFORT[ACTIVITES[0].effort], avant));
    await passe(2); r = await note(15); ok('après une réponse, une autre saisie trop longue redemande', r.n === 5 && r.q && /(?<!\d)4 min libres/.test(await texte()), r, await texte());
    await p.click('button:has-text("C’était avant")'); await passe(9); r = await note(9);
    ok('les saisies expliquées ne prennent pas de place : 9 min en 9 min', r.n === 7 && !r.q && await p.evaluate(() => S.log.at(-2).q === 'avant' && !('q' in S.log.at(-1))), r);
    await passe(3); r = await note(30); ok('le temps libre remonte plus loin que la dernière saisie', r.n === 7 && r.q && /(?<!\d)7 min libres/.test(await texte()), r, await texte());
    const t = await p.evaluate(() => calcul().total); await p.click('button:has-text("Plutôt 7 min")');
    ok('« Plutôt 7 min » : 7 minutes notées, les points qui vont avec, sans réponse gardée', await p.evaluate(t => { const e = S.log.at(-1); return S.log.length === 8 && e.m === 7 && e.o === 'memoire' && !('q' in e) && calcul().total - t === 7 * EFFORT[ACTIVITES[0].effort]; }, t));
    await passe(2); r = await note(30); ok('après « Plutôt », la question reste possible', r.n === 8 && r.q, r);
  },
  async apresChrono(b) {
    const m = await monde(b), p = await m.page('', ipad(0)), { etat, note, passe, texte } = memoire(p);
    const chrono = () => p.evaluate(() => { S.chrono = { a: 3, t: Date.now() - 5 * 6e4 }; fini(); });
    await p.evaluate(() => { S.muet = true; S.log = []; });
    await chrono(); let r = await note(5);
    ok('moins de 90 s après un chrono : la question', r.n === 1 && r.q && /moins d’1 min/.test(await texte()), r, await texte());
    await p.click('text=Je change la durée'); ok('moins d’une minute : changer la durée, rien de noté', await p.evaluate(() => S.log.length === 1 && D.a === 0 && D.r === 0 && !D.m));
    r = await note(5, 0, 3); ok('même activité après un chrono : l’autre question', r.n === 1 && !r.q && /Marche, 5\smin : le chrono l’a déjà noté/.test(await texte()) && !/dans le futur/.test(await texte()), await texte());
    await p.click('text=Ah non, c’est bon'); ok('« Ah non » n’enregistre rien', await p.evaluate(() => S.log.length === 1) && /Parfait\. Moins d’écriture/.test(await texte()), await texte());
    await note(5, 0, 3); const t = await p.evaluate(() => calcul().total); await p.click('text=Oui, encore');
    ok('« Oui, encore » enregistre, tous les points', await p.evaluate(t => S.log.length === 2 && calcul().total - t === 5 * EFFORT[ACTIVITES[3].effort], t));
    await chrono(); r = await note(10); ok('un nouveau chrono relance la question', r.n === 3 && r.q, r);
    await p.click('button:has-text("C’était avant")'); await passe(2); await p.evaluate(() => noteExo(7, 60, jour())); r = await note(10);
    ok('un exercice aussi', r.n === 5 && r.q, r);
    const neuf = o => p.evaluate(o => { S.log = o ? [{ id: Date.now() - 12 * 6e4, j: jour(), a: 3, m: 30, r: 1, x: S.max, ami: '', ...o }] : []; }, o);
    await neuf({ o: 'chrono', id: Date.now() + 1e9 }); r = await note(10);
    ok('horloge reculée : jamais de minutes négatives', r.q && /moins d’1 min/.test(await texte()) && !/Plutôt/.test(await texte()), await texte());
    await neuf(); await p.evaluate(() => { S.cours = [{ a: 1, m: 60, d: new Date().getDay() }]; seance(0); valider(); }); r = await note(60, 0, 1);
    ok('après un cours seul : pas de question', r.n === 2 && !r.q, r);
    await neuf(); await p.evaluate(() => { S.chrono = { a: 3, t: Date.now() - 180 * 6e4 }; fini(); }); await p.click('text=Je ne sais plus'); await p.evaluate(() => { D.r = 1; points(); }); await p.click('text=C’est fait !');
    await note(30, 0, 3); ok('après un chrono oublié : déjà noté', await nb(p) === 1 && /Marche, 30 min : le chrono l’a déjà noté/.test(await texte()), await texte());
    await neuf({ o: 'chrono' }); await note(30, 0, 3);
    ok('même activité, 12 minutes plus tard : le temps écoulé aussi', /le chrono l’a déjà noté/.test(await texte()) && /(?<!\d)12 min libres/.test(await texte()), await texte());
    await p.click('button:has-text("Plutôt 12 min")'); ok('et « Plutôt 12 min » les note', await p.evaluate(() => S.log.length === 2 && S.log.at(-1).m === 12));
    await neuf({ o: 'chrono' }); await p.evaluate(() => noteExo(7, 60, jour())); await note(30, 0, 3);
    ok('un exercice depuis le chrono : la question ordinaire, son temps décompté', /Ça ne rentre pas/.test(await texte()) && /(?<!\d)11 min libres/.test(await texte()), await texte());
  },
  async autreDuree(b) {
    const m = await monde(b), p = await m.page('', ipad(0)), { passe, texte } = memoire(p);
    const appuie = async (nom, n = 1) => { while (n--) await p.click(`[aria-label="${nom}"]`); }, dm = () => p.evaluate(() => D.m);
    const autre = () => p.click('button.tuile:has-text("Autre")'), ouvre = async () => { await passe(200); await p.evaluate(() => { entrees(); deja(); D.a = 0; D.r = 0; deja(); }); await autre(); };
    const fait = async () => { await p.click('text=C’est fait !'); return p.evaluate(() => S.log.at(-1).m); };
    await p.evaluate(() => { S.muet = true; S.log = []; });
    await ouvre(); ok('« Autre » part de 10 min', await dm() === 10);
    await appuie('Enlever 5', 3); ok('pas moins d’une minute', await dm() === 1); ok('1 min notée', await fait() === 1);
    await ouvre(); await appuie('Ajouter 1', 2); ok('12 min notées', await fait() === 12);
    await p.evaluate(() => { entrees(); oups(); }); ok('correction : « Autre » enfoncé avec 12 min', await p.evaluate(() => /Autre12 min/.test(document.querySelector('.tuile[aria-pressed=true][onclick*="D.reg"]')?.textContent)));
    await autre(); await appuie('Ajouter 1'); await p.click('text=C’est corrigé'); ok('ligne corrigée : 13 min', await p.evaluate(() => S.log.length === 2 && S.log.at(-1).m === 13));
    await ouvre(); await appuie('Ajouter 5', 25); ok('pas plus de 120 min', await dm() === 120);
    await p.click('text=toutes faites'); ok('retour aux durées toutes faites, la durée reste', await dm() === 120 && await p.evaluate(() => !D.reg)); ok('120 min notées', await fait() === 120);
    // Le rappel du temps écoulé
    const rappel = (min, plus = '') => p.evaluate(([min, plus]) => { const j = jour(); S.log = [{ id: Date.now() - min * 6e4 - 5e3, j, a: 1, m: 5, r: 0, o: 'chrono' }, { id: Date.now(), j, a: 3, m: 5, r: -1, o: 'parent' }]; entrees(); deja(); if (plus === 'hier') { D.j = jour(-1); deja(); } }, [min, plus]);
    for (const [min, dit] of [[0, 'à l’instant'], [12, 'il y a 12 min'], [130, 'il y a 2 h 10']]) { await rappel(min); ok('rappel : ' + dit, (await texte()).includes('Dernière activité : Danse, ' + dit), await texte()); }
    await rappel(12, 'hier'); ok('hier : pas de rappel', !/Dernière activité/.test(await texte()) && /À peu près, ça suffit/.test(await texte()));
  },
  // « À vérifier », sur la page des parents seulement
  async aVerifier(b) {
    const m = await monde(b), t = await m.page('parents/', {});
    const r = await t.evaluate(() => {
      const j = jour(), midi = new Date(j + 'T12:00').getTime(), ligne = (min, duree) => ({ id: midi + min * 6e4, j, a: 0, m: duree, r: 0 });
      const vue = log => { P.S = propre({ maj: 1, log }); peindre(); return [...document.querySelectorAll('.carte')].map(c => c.innerText).find(x => x.startsWith('À vérifier')) || ''; };
      P.depot = 'a/b'; P.cle = 'x';
      const serre = [0, 2, 4, 6, 8].map(i => ligne(i, 15)), soir = vue([0, 1, 2].map(i => ligne(420 + i, 60))), avant = vue(serre);
      cestBon(j, serre[4].id);
      return { soir, avant, apres: vue(serre), garde: JSON.parse(localStorage['gardiens8iles-parents']).vu.length, retour: vue([...serre, ligne(10, 15)]) };
    });
    ok('une fenêtre trop pleine est signalée', /60 min notées en 8 min/.test(r.avant), r.avant);
    ok('trois lignes notées le soir, rien', !r.soir, r.soir);
    ok('« C’est bon » la retire et s’en souvient', !r.apres && r.garde === 1, r);
    ok('elle revient avec de nouvelles lignes', /75 min notées en 10 min/.test(r.retour), r.retour);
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
