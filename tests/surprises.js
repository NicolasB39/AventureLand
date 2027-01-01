// node tests/surprises.js [dossier du jeu] : mise à jour, cadeau, records, corrections, grosse copie, doubles touchers, exercices, boosters, question de Pincette, frise, restauration
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { execFile } = require('child_process'), { chromium } = require('playwright');
const RACINE = path.resolve(process.argv[2] || path.join(__dirname, '..')), TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml' };
let rate = 0;
const vues = new Set();
const attends = ms => new Promise(f => setTimeout(f, ms));
const ok = (nom, v, ...plus) => { console.log(v ? 'ok ' : 'KO ', nom, ...(v ? [] : plus)); if (!v) rate++; };
async function monde(b, D = {}, racine = RACINE) {
  const m = { D };
  const serveur = http.createServer((q, r) => {
    if (q.url === '/vide') return r.writeHead(200, { 'content-type': 'text/html' }).end();
    const f = path.join(racine, decodeURI(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); });
  });
  await new Promise(f => serveur.listen(0, f));
  m.page = async (nom, stock, sw = 'block') => {
    const c = await b.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: sw });
    c.setDefaultTimeout(15000);
    await c.route('https://api.github.com/**', async r => {
      const q = r.request(), n = q.url().split('/contents/')[1], h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
      if (q.method() === 'PUT') { D[n] = Buffer.from(q.postDataJSON().content, 'base64').toString(); return r.fulfill({ status: 200, headers: h, body: '{}' }); }
      if (!D[n]) return r.fulfill({ status: 404, headers: h, body: '{}' });
      // Au-delà de 1 Mo, GitHub donne le sha sans le contenu
      r.fulfill({ status: 200, headers: h, body: /raw/.test(q.headers().accept) ? D[n] : JSON.stringify(D.gros ? { sha: 'x', content: '', encoding: 'none' } : { sha: 'x', content: Buffer.from(D[n]).toString('base64') }) });
    });
    const p = await c.newPage(), url = `http://localhost:${serveur.address().port}/`;
    p.on('pageerror', e => vues.has(nom + e.message) || (vues.add(nom + e.message), ok(`${nom} : aucune erreur`, false, e.message)));
    await p.goto(url + 'vide');
    await p.evaluate(s => Object.entries(s).forEach(([k, v]) => { localStorage[k] = JSON.stringify(v); }), stock);
    await p.goto(url); await attends(500);
    return p;
  };
  return m;
}
const jour = (d = 0) => new Date(Date.now() + d * 864e5).toLocaleDateString('sv');
const partie = (n, maj) => ({ nom: 'Test', av: 1, code: '1234', log: Array.from({ length: n }, (_, i) => ({ id: Date.now() - 9e6 + i, j: jour(), a: 0, m: 10, r: 0, x: 450, ami: 'piquoti' })), lus: ['x'], duels: [], remis: [], ami: 'piquoti', boosters: [], minis: [], mots: [], max: 450, v: 7, pas: 1680, cours: [], ordres: [], muet: true, maj });
const cle = plus => ({ depot: 'a/b', cle: 'github_pat_test', etat: '', b: 1, ...plus });
const ipad = (n, gh, plus) => ({ gardiens8iles: { ...partie(n, 1000), ...plus }, ...(gh && { 'gardiens8iles-gh': gh }) });
const ouvre = async (b, nom, ...stock) => (await monde(b)).page(nom, ipad(...stock));
const cache = (p, v) => p.evaluate(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v);
const titre = p => p.evaluate(() => document.querySelector('#app h1')?.textContent || '');
// waitForFunction n’attend pas les promesses : on interroge jusqu’au oui
async function jusqua(p, f, x, ms = 20000) { for (const fin = Date.now() + ms; !await p.evaluate(f, x); await attends(200)) if (Date.now() > fin) throw Error('attente dépassée'); }

const essais = {
  async '1 mise à jour'(b, nom) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jeu-'));
    const lit = f => fs.readFileSync(path.join(dir, f), 'utf8'), cacheJeu = () => lit('sw.js').match(/iles-\d+/)[0];
    try {
      fs.cpSync(RACINE, dir, { recursive: true, filter: f => !/[\\/](\.git|node_modules)$/.test(f) });
      const p = await (await monde(b, {}, dir)).page(nom, ipad(1), 'allow'), url = p.url();
      await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 40000 });
      await p.goto(url + 'parents/');
      await jusqua(p, async () => { const r = await navigator.serviceWorker.getRegistration(); return r?.scope.endsWith('parents/') && r.active; }, null, 8000).catch(() => {});
      await attends(1000);
      const ancien = cacheJeu();
      fs.appendFileSync(path.join(dir, 'data.js'), '\nconst NOUVEAU = 42;\n');
      fs.appendFileSync(path.join(dir, 'app.js'), '\nwindow.VERSION = NOUVEAU;\n');
      await require('util').promisify(execFile)('python3', ['cartes.py'], { cwd: dir });
      await p.goto(url);
      await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()));
      // On ferme et on rouvre jusqu’à ce que la nouvelle version soit en place, puis encore une fois
      const rouvre = async () => { await attends(1000); await p.goto('about:blank'); await p.goto(url, { waitUntil: 'domcontentloaded' }); };
      const enPlace = () => p.evaluate(async ([a, n]) => { const k = await caches.keys(); return k.includes(n) && !k.includes(a); }, [ancien, cacheJeu()]);
      let essai = 0;
      do await rouvre(); while (!await enPlace() && ++essai < 8);
      ok(`${nom} : la nouvelle version s’installe`, await enPlace());
      await rouvre(); await attends(1000);
      const v = await p.evaluate(() => window.VERSION);
      ok(`${nom} : après la page parents, le jeu mis à jour marche`, v === 42, 'VERSION =', v);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  },
  async '2 cadeau'(b, nom) {
    const p = await ouvre(b, nom, 1);
    await p.evaluate(() => { S.boosters = [{ t: 1, c: Object.keys(OBJETS), x: {}, d: 0 }]; surprises([{ cad: 1 }], null); });
    const boite = p.locator('[aria-label="Ouvrir le cadeau"]');
    for (let i = 0; i < 2 && await boite.count(); i++) { await boite.click({ force: true }); await attends(400); }
    ok(`${nom} : plus rien à offrir, aucune boîte bloquée`, !await boite.count(), await titre(p));
  },
  async '3 records'(b, nom) {
    const p = await ouvre(b, nom, 1);
    const essai = (t, n) => p.evaluate(([t, n]) => { test(t); X.t = n; testFin(); if (!TESTS[t].chrono) noter(X.n = n); }, [t, n]);
    const garde = t => p.evaluate(t => JSON.parse(localStorage.gardiens8iles).tests.find(e => e.t === t)?.n, t);
    await essai(1, 45); await p.click('text=Je recommence'); await p.click('text=Pas maintenant');
    ok(`${nom} : « Je recommence » puis abandon, 45 s gardées`, await garde(1) === 45, await garde(1));
    await p.evaluate(() => { S.tests = []; });
    await essai(1, 45); await p.click('text=Je recommence'); await p.evaluate(() => { X.t = 12; testFin(); });
    ok(`${nom} : 45 s puis 12 s, 45 gardées`, await garde(1) === 45, await garde(1));
    await essai(0, 30); await p.click('text=Je me suis trompée'); await p.click('[aria-label="Enlever 5"]'); await p.click('text=C’est mon score');
    ok(`${nom} : « Je me suis trompée » corrige le nombre`, await garde(0) === 25, await garde(0));
  },
  async '4 compagnon'(b, nom) {
    const ligne = (d, a) => ({ id: Date.now() + d * 864e5, j: jour(d), a, m: 60, r: 0, x: 450, ami: 'plouffon', o: 'memoire' });
    const p = await ouvre(b, nom, 0, null, { ami: 'plouffon', log: [ligne(-2, 1), ligne(-1, 2)] });
    await p.evaluate(() => { entrees(); deja(); Object.assign(D, { a: 0, m: 120, r: 0 }); deja(); });
    await p.click('text=C’est fait !'); await attends(300);
    const avant = await p.evaluate(() => {
      const e = S.log.at(-1), C = calcul(S.log.map(x => x === e ? { ...x, m: 115 } : x));
      inviter('valsouris');
      return { n: S.log.length, ancien: C.xp.plouffon, nouveau: calcul().xp.valsouris, total: C.total };
    });
    await p.evaluate(() => entrees()); await p.click('button:has-text("Corriger :")');
    await p.click('button.tuile:has-text("Autre")'); await p.click('[aria-label="Enlever 5"]'); await p.click('text=C’est corrigé');
    const apres = await p.evaluate(() => { const C = calcul(); return { n: S.log.length, ancien: C.xp.plouffon, nouveau: C.xp.valsouris, total: C.total, m: S.log.at(-1).m }; });
    ok(`${nom} : 120 → 115 min après un changement, l’ancien perd 5 min, le nouveau rien`, apres.m === 115 && ['n', 'ancien', 'nouveau', 'total'].every(k => apres[k] === avant[k]), 'attendu', avant, 'obtenu', apres);
  },
  async '5 grosse copie'(b, nom) {
    for (const [lignes, maj, sien, attendu, quoi] of [[6, 5000, 1, 6, 'plus récente que l’iPad : pas écrasée'], [1, 1000, 2, 2, 'iPad à jour : la copie part']]) {
      const m = await monde(b, { 'gardiens.json': JSON.stringify(partie(lignes, maj), null, 1), gros: true }), p = await m.page(nom, ipad(sien, cle({ vu: 1000 })));
      await p.evaluate(() => sauver()); await attends(3600);
      const n = JSON.parse(m.D['gardiens.json']).log.length;
      ok(`${nom} de plus de 1 Mo, ${quoi}`, n === attendu, 'activités dans la copie :', n, await p.evaluate(() => GH.etat));
    }
  },
  async '6 double toucher'(b, nom) {
    const p = await ouvre(b, nom, 1);
    await p.evaluate(() => { surprises([{ boo: 1 }], ''); dechirer(); });
    await p.waitForSelector('#tiree'); await attends(800);
    const r = await p.locator('#tiree').boundingBox(), touche = () => p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
    await touche(); await attends(200); await touche(); await attends(600);
    const t = await titre(p);
    ok(`${nom} : à 200 ms, on reste sur la carte 1`, !/Carte [2-6] sur/.test(t), t);
    // Repart de la carte 1 retournée, même si elle a été sautée
    if (/Carte [2-6] sur/.test(t)) { await touche(); await attends(600); }
    const n = () => p.evaluate(() => B.n), a = await n();
    await attends(800); await p.locator('#tiree').click(); await attends(500);
    ok(`${nom} : après 800 ms, on avance`, await n() === a + 1, await titre(p));
  },
  async '7 exercice'(b, nom) {
    const lance = async () => {
      const p = await ouvre(b, nom, 1);
      await p.evaluate(() => exos('muscle'));
      await p.click('button.carte >> nth=0'); await p.click('text=C’est parti !'); await attends(4000);
      return p;
    };
    const note = p => p.evaluate(() => S.log.filter(e => e.o === 'exos').map(e => 60 * e.m + e.s));
    const une = l => l.length === 1 && l[0] >= 2 && l[0] <= 6;
    await Promise.all([(async () => {
      const p = await lance();
      await cache(p, true); await p.reload(); await attends(500);
      const a = await note(p); await p.reload(); await attends(500); const z = await note(p);
      ok(`${nom} : caché puis rechargé, noté une seule fois`, une(a) && String(a) === String(z), 'secondes notées :', a, z);
    })(), (async () => {
      const p = await lance();
      await cache(p, true); await attends(500); await cache(p, false);
      await p.click('#fexo button:has-text("Stop")'); await attends(500);
      const a = await note(p); await p.reload(); await attends(500); const z = await note(p);
      ok(`${nom} : caché, revenu, terminé : compté une seule fois`, une(a) && String(a) === String(z), 'secondes notées :', a, z);
    })()]);
  },
  async '10 jour plein'(b, nom) {
    const p = await ouvre(b, nom, 1);
    const r = await p.evaluate(() => {
      const h = n => Math.floor(Math.random() * n), perdus = [];
      for (let i = 0; i < 300; i++) {
        const max = [120, 450][h(2)];
        S = { ...neuf(), max, ami: 'piquoti' };
        const seance = (j, k) => S.log.push({ id: Date.now() + k, j, a: h(8), m: 5 + h(90), r: 0, x: max, ami: 'piquoti', o: 'chrono' });
        for (let k = 0; k < 9; k++) seance(jour(k % 3 - 3), k - 9e7);
        for (let k = 0; k < 7; k++) {
          const a = calcul();
          if (h(2)) { seance(jour(), k); continue; }
          noteExo([5, 7][h(2)], 1 + h(900), jour());
          const z = calcul();
          if (z.parJour[jour()] > max || Object.keys(a.xp).some(c => !(z.xp[c] >= a.xp[c]))) perdus.push([max, a.xp, z.xp]);
        }
      }
      return perdus;
    });
    ok(`${nom} : un exercice ne retire de points à aucune créature`, !r.length, r.length, JSON.stringify(r[0]));
  },
  async '8 boosters'(b, nom) {
    const p = await ouvre(b, nom, 0);
    const ko = await p.evaluate(() => {
      const ko = [], de = n => Math.floor(Math.random() * n);
      sauver = () => {};
      for (let g = 0; g < 20; g++) {
        S = { ...neuf(), nom: 'a', muet: true };
        const ouvre = () => {
          for (let n = boostersPrets(calcul()); n > 0; n--) {
            tirer();
            const c = S.boosters.at(-1).c;
            if (c.length !== 6 || new Set(c).size !== 6 || !c.every(k => CARTE[k])) ko.push(['cartes', g, c]);
          }
          const C = calcul(), du = 1 + Math.floor(C.total / 120) - C.retenus;
          if (S.boosters.length !== du || boostersPrets(C)) ko.push(['compte', g, C.total, S.boosters.length, du]);
        };
        for (let k = 0; k < 60; k++) {
          S.log.push({ id: 1e12 + k * 1e6, j: plusJours('2026-01-01', k >> 1), a: de(ACTIVITES.length), m: 1 + de(100), r: -1, x: S.max, ami: S.ami, o: 'memoire' });
          arrivees({ xp: {} }, calcul());
          if (calcul().bloque && S.boss < NB_BOSS && Math.random() < .5) S.boss++;
          ouvre();
        }
        S.boss = NB_BOSS; ouvre();
      }
      return ko;
    });
    ok(`${nom} : 120 points = 1 booster, 6 cartes différentes, sur 20 parties`, !ko.length, ko.length, JSON.stringify(ko.slice(0, 3)));
  },
  async '11 question de Pincette'(b, nom) {
    const m = await monde(b), p = await m.page(nom, ipad(0));
    // avant : [minutes écoulées, activité, minutes notées, compté par] ; elle note ensuite « n » minutes de « a », de mémoire
    const note = (avant, a, n) => p.evaluate(([avant, a, n]) => {
      S.log = avant.map(([il, a, m, o]) => ({ id: Date.now() - il * 6e4, j: jour(), a, m, r: 0, x: 450, ami: 'piquoti', o }));
      D = { a, m: n, r: 0, j: jour() }; cestFait();
      return $('#app .bulle')?.textContent.includes('le chrono') ? 'chrono' : $('#app').textContent.includes('dans le futur') ? 'question' : 'notée';
    }, [avant, a, n]);
    const r = await note([[10, 3, 1, 'memoire'], [5, 5, 3, 'exos']], 3, 6);
    ok(`${nom} : marche cohérente, rien à demander`, r === 'notée', r);
    ok(`${nom} : à moins de 90 s d’une saisie de mémoire, rien`, await note([[1, 3, 5, 'memoire']], 1, 30) === 'notée');
    ok(`${nom} : renoter ce que le chrono vient de compter`, await note([[60, 3, 5, 'memoire'], [2, 0, 13, 'chrono']], 0, 10) === 'chrono');
    await p.click('text=Oui, encore');
    ok(`${nom} : « Oui, encore » gardé`, await p.evaluate(() => S.log.at(-1).q) === 'encore');
    const q = await note([[12, 3, 5, 'memoire'], [8, 1, 2, 'memoire'], [4, 3, 3, 'memoire']], 0, 16);
    ok(`${nom} : 16 min dans une série, question`, q === 'question', q);
    await p.click('button:has-text("C’était avant")');
    const [garde, copie] = await p.evaluate(() => { const t = JSON.stringify(S); charger(t); return [S.log.at(-1).q, JSON.stringify(S)]; });
    ok(`${nom} : réponse gardée après export puis import`, garde === 'avant', garde);
    const P = await (await monde(b, { 'gardiens.json': copie })).page(nom, { 'gardiens8iles-parents': { depot: 'a/b', cle: 'github_pat_test' } });
    await P.goto(P.url() + 'parents/');
    await jusqua(P, () => /Elle a dit\s: c’était avant/.test(document.body.innerText), null, 8000).catch(() => {});
    ok(`${nom} : la page parents le dit`, /Elle a dit\s: c’était avant/.test(await P.evaluate(() => document.body.innerText)));
  },
  async '12 frise'(b, nom) {
    const m = await monde(b), p = await m.page(nom, { ...ipad(0), 'gardiens8iles-parents': { depot: 'a/b', cle: 'x' } });
    const f = await p.evaluate(() => {
      const t = Date.now(), l = (il, m, o, q) => ({ id: t - il * 6e4, j: jour(), a: 3, m, r: 0, x: 450, ami: 'piquoti', o, q }), w = tempsLibre([l(60, 5, 'memoire'), l(30, 50, 'chrono'), l(20, 40, 'memoire', 'avant'), l(10, 4, 'memoire')], t);
      return [w.libre, (t - w.de) / 6e4, w.pris.map(e => e.m).join()].join(' ');
    });
    ok(`${nom} : meilleure fenêtre, son début, et une réponse ne prend pas de place`, f === '26 30 4', f);
    const q = await p.evaluate(() => {
      S.log = Array.from({ length: 15 }, (_, i) => ({ id: Date.now() - (150 - i * 9) * 6e4, j: jour(), a: i % 6, m: i ? 6 : 5, r: 0, x: 450, ami: 'piquoti', o: 'memoire' }));
      D = { a: 0, m: 90, r: 0, j: jour() }; cestFait();
      const s = $('#app svg[role=img]'), r = s.getBBox();
      return [s.querySelectorAll('g:first-of-type > rect').length, r.x >= 0 && r.x + r.width <= 1180, s.ariaLabel.replace(/\s/g, ' ')];
    });
    ok(`${nom} : 14 activités déjà notées tiennent dans l’écran`, q[0] === 15 && q[1] && /1 h 24 déjà notées, 1 h 06 libres\. Tu notes 1 h 30, dont 24 min/.test(q[2]), q);
    await p.goto(p.url() + 'parents/'); await attends(300);
    const r = await p.evaluate(() => {
      const j = jour(), d = date(j), h = (H, M) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), H, M).getTime(), l = (H, M, a, m, o, plus) => ({ id: h(H, M), j, a, m, o, ...plus });
      const vue = (log, ordres = []) => { P.S = propre({ log }); P.ordres = ordres; JOUR = (new Date().getDay() + 6) % 7; peindre(); return $('.friseF'); };
      const texte = f => f.innerText.replace(/\s+/g, ' '), serie = [l(12, 0, 3, 4, 'chrono'), l(12, 20, 1, 30, 'memoire'), l(12, 30, 0, 5, 'memoire', { q: 'avant' })];
      const a = vue(serie), dit = texte(a), doutes = a.querySelectorAll('.partF i').length, libre = Math.ceil(tempsLibre(serie.slice(0, 1), serie[1].id).libre);
      const b = vue(serie, [{ id: 1, t: 'retrait', l: serie[1].id }]), retire = b.querySelectorAll('.partF i').length;
      const vide = [vue([]), vue([l(18, 0, 1, 60, 'cours'), { ...l(9, 0, 1, 20, 'memoire'), id: h(33, 0) }])];
      const ex = placer([l(16, 0, 5, 19, 'exos', { d: h(12, 0) })], j)[0].seg, nuit = placer([l(24, 10, 1, 20, 'chrono')], j)[0].seg;
      vue(Array.from({ length: 24 }, (_, i) => l(12, 2 + i * 2, i % 6, 1, 'chrono')));
      const im = [...$('.friseF').querySelectorAll('image')].map(e => e.getBoundingClientRect()).sort((a, b) => a.x - b.x);
      return { dit, doutes, libre, retire, vide, ex: ex.join(), nuit: nuit.join(), serres: im.length === 24 && im.every((r, i) => !i || r.x >= im[i - 1].right - 1) };
    });
    ok(`${nom} : sans place, le même compte que le jeu ; sa réponse à part, sans « ? »`, r.libre === 20 && r.doutes === 1 && /10 min sans place/.test(r.dit) && /Elle a dit : c’était avant/.test(r.dit), r);
    ok(`${nom} : retrait en attente, jour vide ou sans heure connue`, !r.retire && !r.vide[0] && !r.vide[1], r);
    ok(`${nom} : exercices repris, deux traits ; chrono de minuit entier`, r.ex === '719,720,959,960' && r.nuit === '1430,1450', r.ex, r.nuit);
    ok(`${nom} : 24 dessins dans une heure, aucun ne se recouvre`, r.serres);
  },
  async '9 restauration'(b, nom) {
    const p = await ouvre(b, nom, 2);
    const chrono = await p.evaluate(f => { S.chrono = { a: 0, t: Date.now() - 6e5 }; sauver(); const a = S.chrono; charger(f); return [a, JSON.parse(localStorage.gardiens8iles).chrono]; }, JSON.stringify(partie(3, 5000)));
    ok(`${nom} pendant un chrono : celui de l’iPad est gardé`, chrono[1]?.t === chrono[0].t && chrono[1].a === 0, chrono[1]);
    const perdus = await p.evaluate(async () => {
      const j = jour(), t = Date.now(), c = CARTES.filter(k => !k.ultra && !k.pref).map(k => k.id);
      Object.assign(S, { chrono: null, tests: [{ j, t: 1, n: 20 }], defis: [{ j, id: 'piquoti', d: DEFIS[0].nom }], boosters: [{ t, c: c.slice(0, 6), x: { piquoti: 10 }, d: 1 }], minis: [{ t, c: ['h_pirate'], x: {}, d: 0, b: 1 }], mots: [{ t, m: 'a', de: 'b', b: 1, lu: j }], trouv: [{ j, k: Object.keys(TROUVES)[0] }], objets: ['v_clown'], tenue: { h: 'h_pirate' }, troc: [{ t, c: c[9] }], vues: [c[0]], combat: { j: 2, n: 1, d: ['a', 'b', 'c'], js: [j] }, rdv: j + '1', scenes: [1, 0], cours: [{ a: 0, m: 60, d: 3, s: jour(1) }], vacances: true, ordres: [t], boss: 2, mb: 3, avance: -30, remis: [0], duels: [0], brille: ['piquoti'], cadeau: 'Un livre', duree: DUREES[0] });
      S.log.push({ id: t, j, a: 7, m: 0, r: -1, x: 450, ami: 'piquoti', o: 'exos', s: 12 }, { id: t + 1, j, a: 1, m: 60, r: 0, x: 450, ami: '', o: 'cours', k: 0 });
      let f; navigator.canShare = () => true; navigator.share = async d => { f = await d.files[0].text(); };
      await exporter();
      const tri = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v), a = JSON.parse(f);
      charger(f);
      return Object.keys(a).filter(k => !['maj', 'code', 'chrono', 'oups'].includes(k) && tri(a[k]) !== tri(S[k])).map(k => [k, a[k], S[k]]);
    });
    ok(`${nom} : export puis import, rien de perdu`, !perdus.length, JSON.stringify(perdus).slice(0, 600));
  }
};
(async () => {
  const b = await chromium.launch();
  const lance = ([n, essai]) => essai(b, n).catch(e => ok(n, false, e.message.split('\n')[0])), tous = Object.entries(essais), chrono = ([n]) => n[0] === '6';
  await Promise.all(tous.filter(e => !chrono(e)).map(lance));
  await Promise.all(b.contexts().map(c => c.close()));
  // Les doubles touchers se mesurent à part, sans rien d'autre qui ralentisse
  await Promise.all(tous.filter(chrono).map(lance));
  await b.close(); console.log(rate ? `${rate} échec(s)` : 'TOUT BON'); process.exit(rate ? 1 : 0);
})();
