/* ---------- Mes progrès : carnet, blasons, records ---------- */
const MOIS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const somme = l => l.reduce((s, e) => s + e.m, 0);
const plusJours = (j, n) => { const d = date(j); d.setDate(d.getDate() + n); return iso(d); };
const court = j => { const d = date(j); return `${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS[d.getMonth()]}`; };
const du = l => { const f = plusJours(l, 6); return `${l.slice(5, 7) === f.slice(5, 7) ? date(l).getDate() : court(l)} au ${court(f)}`; };
// Regroupe le journal : par jour, par semaine…
const range = (l, cle) => l.reduce((o, e) => ((o[cle(e)] ||= []).push(e), o), {});
const plusGros = o => Object.entries(o).map(([k, l]) => [k, somme(l), l]).sort((a, b) => b[1] - a[1] || b[0].localeCompare(a[0]))[0];

const pageP = (nom, titre, corps) => montrer(`<div class="col" style="height:100%;background:var(--fond);padding:22px 28px 24px;gap:14px"><div class="row" style="gap:18px;color:#FFF6DE">${retour()}<h1 style="font-size:36px">${titre}</h1><div class="seg" id="ongl" style="margin-left:auto;color:var(--k)">${[['carnet', 'Carnet'], ['blasons', 'Blasons'], ['records', 'Records']].map(([f, t]) => `<button aria-pressed="${f === nom}" onclick="${f}()">${t}</button>`).join('')}</div></div>${corps}</div>`);

/* Le carnet : une ligne par semaine, un tampon par activité */
const ANCRE = '<svg width="46" height="46" viewBox="0 0 60 60" fill="none" stroke="#5B7E93" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="11" r="6"/><path d="M30 17v35M19 25h22M9 36q3 16 21 16t21-16M9 36l-3 7M9 36l7 3M51 36l3 7M51 36l-7 3"/></svg>';
function carnet(p = 0) {
  const semaines = range(faites(), e => semaineDe(e.j)), ici = semaineDe(jour()), tot = somme(S.log), toutes = [];
  const debut = Object.keys(semaines).sort()[0] || ici;
  for (let l = ici; l >= debut; l = plusJours(l, -7)) toutes.push(l);
  const vues = toutes.slice(p * 8, p * 8 + 8);
  const lignes = vues.map(l => {
    const s = semaines[l], nom = l === ici ? 'Cette semaine' : du(l);
    if (!s) return `<div class="s">${nom}</div><div class="ancre">${l === ici ? img('bateau', 50) : ANCRE}${l === ici ? 'Une semaine toute neuve ! On part où ?' : ANCRES[Math.floor(date(l) / 6048e5) % ANCRES.length]}</div>`;
    const jours = range(s, e => e.j);
    return `<div class="s">${nom}<b>${duree(somme(s))}</b></div>` + [0, 1, 2, 3, 4, 5, 6].map(d => {
      const e = jours[plusJours(l, d)];
      if (!e) return '<div></div>';
      const a = Object.entries(range(e, x => x.a)).map(([a, x]) => [a, somme(x)]).sort((x, y) => y[1] - x[1]).slice(0, 3), k = [1, .8, .7][a.length - 1];
      return `<div><span class="tamp" style="transform:rotate(${(d * 37 + +l.slice(8) * 23) % 17 - 8}deg)">${a.map(([a, m]) => img('t_' + ACTIVITES[a].type, Math.round(k * (m >= 60 ? 50 : m >= 30 ? 42 : 36)), ACTIVITES[a].nom)).join('')}</span><b>${duree(somme(e))}</b></div>`;
    }).join('');
  }).join('');
  const esc_ = ESCALES.find(e => e[0] * 60 > tot), films = Math.floor(tot / 90);
  pageP('carnet', 'Mon carnet de bord', `<div class="row" style="flex:1;gap:22px;align-items:stretch;min-height:0"><div class="carte col" style="flex:1;padding:12px 22px 10px"><div class="cal"><div class="h"></div>${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(j => `<div class="h">${j}</div>`).join('')}${lignes}</div>
  ${vues.length < 6 ? `<div class="col" style="flex:1;align-items:center;justify-content:center;gap:10px"><div class="roulis">${img('bateau', vues.length > 4 ? 90 : 170)}</div><p style="font-size:18px">La suite du carnet est toute blanche. À toi de la remplir !</p></div>` : '<span style="flex:1"></span>'}
  <div class="row" style="justify-content:space-between;height:44px;font-size:17px">${p * 8 + 8 < toutes.length ? `<button class="btn sec pg" onclick="carnet(${p + 1})">Plus ancien</button>` : '<span class="pg"></span>'}<span>Plus le tampon est gros, plus tu as bougé longtemps.</span>${p ? `<button class="btn sec pg" onclick="carnet(${p - 1})">Plus récent</button>` : '<span class="pg"></span>'}</div></div>
  <div class="col" style="width:326px;flex:none;gap:16px"><div class="carte col" style="padding:18px 20px;gap:6px;align-items:center;text-align:center;font-size:18px"><b>Depuis le début</b><span class="f titre" style="font-size:${tot % 60 && tot >= 60 ? 54 : 70}px;--o:4px;white-space:nowrap">${duree(tot)}</span><b>d’aventures</b><p>${films > 1 ? `C’est comme regarder<br><b class="rg">${films} films à la suite</b>.<br>Mais debout. Et en vrai.` : tot ? 'Un beau début. Le bateau a déjà quitté le port !' : 'Le bateau est prêt. Il n’attend que toi !'}</p></div>
  ${esc_ ? `<div class="carte row" style="padding:14px 18px;gap:12px;font-size:17px">${img('bateau', 66)}<div class="col" style="flex:1;gap:7px"><b style="font-size:18px">Prochaine escale : ${esc_[0]}\u00a0h</b><div class="jauge" style="height:20px"><i style="width:${100 * tot / esc_[0] / 60}%"></i></div><span>${esc_[1]}</span></div></div>` : ''}
  <div style="flex:1;position:relative"><div class="abs bulle" data-de="img[src*=pincette]" style="right:0;bottom:158px;width:280px;font-size:17px">${toutes.length > 1 ? 'J’ai tout noté, tampon par tampon. Avec les pinces, c’est du grand art.' : 'Un carnet tout neuf. Personne ne marche dessus. Surtout pas moi.'}</div><div class="abs" style="right:0;bottom:-12px">${img('pincette', 150)}</div></div></div></div>`);
}

/* Les blasons : un par activité, selon le temps passé */
const temps = (a, l = S.log) => somme(l.filter(e => e.a === a));
const niveau = m => NIVEAUX.findLastIndex(n => m >= n.h * 60);
const deN = n => (/^[ao]/.test(NIVEAUX[n].nom) ? 'd’' : 'de ') + NIVEAUX[n].nom;
function blason(type, n, w) {
  const [a, b, c] = n < 0 ? ['#D8CDB8', '#A89A86', '#EDE5D3'] : NIVEAUX[n].c, u = `g${type}${w}`, nb = n > 3 ? n - 3 : n + 1;
  return `<span style="position:relative;display:block;width:${w}px;height:${w * 1.16}px"><svg width="${w}" height="${w * 1.16}" viewBox="0 0 100 116"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M50 4Q70 16 95 13V58Q92 94 50 112 8 94 5 58V13Q30 16 50 4Z" fill="url(#${u})" stroke="#3B2436" stroke-width="4" stroke-linejoin="round"/><path d="M50 15Q68 25 85 23V57Q82 86 50 101 18 86 15 57V23Q32 25 50 15Z" fill="#FFF6DE" fill-opacity="${n < 0 ? .35 : .5}" stroke="${b}" stroke-width="2.5" stroke-linejoin="round" ${n < 0 ? 'stroke-dasharray="5 5"' : ''}/>${n < 0 ? '' : Array.from({ length: nb }, (_, i) => `<path transform="translate(${50 + (i - (nb - 1) / 2) * (n > 3 ? 22 : 15)} ${n > 3 ? 86 : 88}) scale(${n > 3 ? .56 : .36})" d="M0-17l4.500 10 11 1-8.500 7 3 11-10-6-10 6 3-11-8.500-7 11-1Z" fill="${n > 3 ? '#FFC93C' : '#C9503F'}" stroke="#3B2436" stroke-width="5" stroke-linejoin="round"/>`).join('')}</svg><img src="${src('t_' + type)}" alt="" style="position:absolute;left:25%;top:${n > 3 ? 17 : 21}%;width:50%;${n < 0 ? 'filter:grayscale(1);opacity:.5' : ''}"></span>`;
}
// Ce qui manque pour le blason suivant ; après l'or, c'est un secret
function suivant(m) {
  const n = niveau(m), nx = NIVEAUX[n + 1], b = n < 0 ? 0 : NIVEAUX[n].h * 60;
  return nx ? { p: Math.max(5, 100 * (m - b) / (nx.h * 60 - b)), t: `Encore <b>${duree(nx.h * 60 - m)}</b>`, pour: n >= 3 ? 'pour le blason secret' : n < 0 ? `pour le ${nx.nom}` : `pour ${/^[ao]/.test(nx.nom) ? 'l’' : 'le '}${nx.nom}` } : { p: 100, t: 'Le plus beau', pour: 'des blasons !' };
}
function blasons() {
  const m = temps(0), n = niveau(m), s = suivant(m);
  pageP('blasons', 'Mes blasons', `<div class="row" style="flex:1;gap:20px;align-items:stretch;min-height:0">
  <div style="width:372px;flex:none;position:relative;overflow:hidden;border:4px solid var(--k);border-radius:22px;background:url(${src('bg_fleuret')}) 30% center/cover,${flou(src('bg_fleuret'))} 30% center/cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140A0,#2B214000 30% 55%,#2B2140C0 85%)"></div>
  <div class="abs f titre" style="left:0;right:0;top:20px;text-align:center;font-size:44px;--o:3.5px">Escrime</div><img class="abs" src="${src('garde' + S.av)}" alt="" style="left:-46px;top:104px;width:330px"><div class="abs" style="right:14px;top:236px;transform:rotate(4deg);filter:drop-shadow(0 8px 10px #2B214090)">${blason('acier', n, 176)}</div>
  <div class="abs carte col" style="left:14px;right:14px;bottom:14px;padding:14px 18px 16px;gap:8px;font-size:17px"><div class="row" style="justify-content:space-between"><span class="f" style="font-size:21px;white-space:nowrap">${n < 0 ? 'En route !' : `Blason ${deN(n)}`}</span><b style="font-size:18px;white-space:nowrap">${duree(m)}</b></div><div class="jauge" style="height:22px"><i class="rouge" style="width:${s.p}%"></i></div><span>${s.t} ${s.pour}</span></div></div>
  <div style="flex:1;display:grid;grid-template:repeat(2,1fr)/repeat(4,1fr);gap:14px">${ACTIVITES.map((a, i) => { if (!i) return ''; const m = temps(i), n = niveau(m), s = suivant(m); return `<div class="carte bl"><span class="f" style="font-size:20px">${a.nom}</span>${blason(a.type, n, 112)}<b>${n < 0 ? 'En route !' : `Blason ${deN(n)}`}</b><div class="jauge"><i style="width:${s.p}%"></i></div><span style="font-size:16px;line-height:1.25">${s.t}<br>${s.pour}</span></div>`; }).join('')}
  <div style="position:relative"><div class="abs bulle" data-de="img[src*=pincette]" style="left:0;right:0;bottom:186px;font-size:16px;padding:10px 14px">Bois, bronze, argent, or. Et après l’or ? Secret.</div><div class="abs" style="left:10px;bottom:0">${img('pincette', 160)}</div></div></div></div>`);
}
// Blasons gagnés entre deux journaux
const blasonsGagnes = (avant, apres) => ACTIVITES.flatMap((a, i) => { const n = niveau(temps(i, apres)); return n > niveau(temps(i, avant)) ? [{ bla: i, n }] : []; });

/* Les records : elle ne se mesure qu'à elle-même */
const essais = t => S.tests.filter(e => e.t === t).sort((a, b) => a.j.localeCompare(b.j));
const compte = (n, T) => T.chrono ? `${n} s` : `${n} ${n > 1 ? T.unite : T.unite.slice(0, -1)}`;
function records(t = records.t || 0) {
  records.t = t;
  const J = plusGros(range(faites(), e => e.j)), W = plusGros(range(faites(), e => semaineDe(e.j))), lundi = semaineDe(jour()), nd = S.defis.filter(d => semaineDe(d.j) === lundi).length;
  const rec = (im, t, v, s) => `<div class="carte rec">${im}<span class="col" style="gap:3px;align-items:flex-start"><b style="font-size:17px;white-space:nowrap">${t}</b><span class="f titre" style="font-size:42px;--o:3px;white-space:nowrap">${v}</span><span style="font-size:16px;line-height:1.2">${s}</span></span></div>`;
  const T = TESTS[t], l = essais(t), top = Math.max(...l.map(e => e.n)), rouge = l.findLastIndex(e => e.n === top), plus = top - l[0]?.n;
  // Six fanions au plus : le premier, le record et les derniers
  const six = new Set([l[0], l[rouge]]);
  for (let i = l.length - 1; i >= 0 && six.size < 6; i--) six.add(l[i]);
  const vus = l.filter(e => six.has(e));
  const drapeau = e => {
    const h = (serre ? 200 : 290) * Math.max(serre ? .21 : .17, e.n / (top || 1)), or = e === l[rouge], w = or ? 88 : 78;
    return `<button class="mat" onclick="enlever(${t},'${e.j}')" aria-label="Fanion du ${court(e.j)} : ${compte(e.n, T)}"><span style="height:${h}px"></span><svg style="bottom:${h - 2}px" width="${w}" height="46" viewBox="0 0 ${w} 46"><path d="M2 3Q${w / 2} 12 ${w - 4} 4L${w - 15} 22 ${w - 4} 40Q${w / 2} 34 2 42Z" fill="${or ? '#C9503F' : '#F3E3C0'}" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/><text x="${w / 2 - 6}" y="31" text-anchor="middle" font-family="Chelsea Market" font-size="24" fill="${or ? '#FFF6DE' : '#3B2436'}">${e.n}</text></svg><b>${e.j === jour() ? 'Aujourd’hui' : court(e.j)}</b></button>`;
  };
  // La plus longue séance au chrono de chaque activité ; la page se resserre pour lui faire de la place
  const L = Object.values(longues(S.log)), serre = L.length ? 1 : 0;
  pageP('records', 'Mes records', `<div class="row ${serre ? 'serre' : ''}" style="gap:16px">${rec(img('t_' + ACTIVITES[J ? J[2].sort((a, b) => b.m - a.m)[0].a : 0].type, 72), 'Ma plus grosse journée', J ? duree(J[1]) : '?', J ? J[0] === jour() ? 'C’est aujourd’hui !' : `Le ${LONGS[date(J[0]).getDay()].toLowerCase()} ${court(J[0])}` : 'Bientôt la première !')}${rec(img('coffre', 84), 'Ma plus belle semaine', W ? duree(W[1]) : '?', W ? W[0] === lundi ? 'C’est celle-ci !' : `Du ${du(W[0])}` : 'Bientôt la première !')}${rec(dessinHote(hote(), 96), 'Défis réussis', S.defis.length, nd ? `Dont ${nd} cette semaine` : 'Ton compagnon en a plein d’autres')}</div>
  ${serre ? `<div class="carte longues"><h2>Mes plus longues séances</h2><div>${L.map(e => `<span>${img('t_' + ACTIVITES[e.a].type, 46)}<span>${ACTIVITES[e.a].nom.replace('Courir/jouer avec', 'Avec').replace(' physiques', '')}<i>${duree(e.m)}</i>${e.j === jour() ? 'Aujourd’hui' : court(e.j)}</span>${e.j === jour() ? '<em>Nouveau !</em>' : ''}</span>`).join('')}</div></div>` : ''}
  <div class="row" style="flex:1;gap:16px;align-items:stretch;min-height:0"><div class="carte col" style="flex:1;padding:${serre ? '10px 24px' : '16px 24px 14px'};gap:4px"><div class="row" style="justify-content:space-between;min-height:38px"><h2 style="font-size:26px">${T.titre}</h2>${l.length ? `<span class="f" style="padding:5px 14px;border-radius:99px;background:var(--j);font-size:18px">${plus > 0 ? `${compte(plus, T)} de plus qu’au début !` : 'Premier fanion planté !'}</span>` : ''}</div><p style="font-size:17px">${l.length ? 'Un fanion par essai. Une erreur ? Touche le fanion pour l’enlever.' : T.but}</p>
  ${l.length ? `<div class="mats">${vus.map(drapeau).join('')}</div>` : `<div class="col" style="flex:1;align-items:center;justify-content:center;gap:12px"><div class="flotte">${img('balise', 230)}</div><b style="font-size:19px">Plante ton premier fanion ici !</b></div>`}
  <div class="row" style="gap:16px"><button class="btn" style="height:66px;font-size:26px;flex:none" onclick="test(${t})">${l.length ? 'Refaire le test !' : 'Premier essai !'}</button><span style="font-size:17px">Une fois par semaine, c’est parfait. Les jours fatigués, on laisse les fanions tranquilles.</span></div></div>
  <div class="col" style="width:330px;gap:12px"><h2 style="color:#FFF6DE;font-size:22px">Mes petits tests</h2>${TESTS.map((T, i) => { const l = essais(i), m = Math.max(...l.map(e => e.n)); return `<button class="tuile row" aria-pressed="${i === t}" style="gap:12px;padding:0 14px;height:${serre ? 76 : 92}px;text-align:left" onclick="records(${i})">${img('t_' + T.type, 54)}<span class="col" style="gap:4px"><span class="f" style="font-size:19px">${T.nom}</span><span style="font:600 17px Mali">${l.length ? `Record : <b class="rg">${compte(m, T)}</b>` : 'À essayer'}</span></span></button>`; }).join('')}<div style="flex:1;position:relative"><div class="abs" id="pin" style="left:-6px;bottom:-14px">${img('pincette', serre ? 112 : 134)}</div><div class="abs bulle" data-de="#pin img" style="left:${serre ? 112 : 136}px;right:0;bottom:${serre ? 4 : 22}px;font-size:16px;padding:9px 13px">Mon record de sieste tient toujours.</div></div></div></div>`);
}

// Enlever un fanion planté par erreur
function enlever(t, j) {
  const e = essais(t).find(e => e.j === j), v = document.createElement('div');
  v.className = 'voile'; v.innerHTML = `<div class="boite carte" style="text-align:center;font-size:19px"><h2 style="font-size:27px">Enlever ce fanion ?</h2><p>${compte(e.n, TESTS[t])}, le ${court(j)}</p><div class="row" style="gap:12px;justify-content:center"><button class="btn sec" style="height:64px" onclick="records()">Je le garde</button><button class="btn" style="height:64px;font-size:24px" onclick="S.tests=S.tests.filter(e=>e.t!==${t}||e.j!=='${j}');sauver();records()">Je l’enlève</button></div></div>`;
  app.append(v);
}

/* Un petit test : 30 secondes, ou le plus longtemps possible */
function test(t) {
  const T = TESTS[t];
  X = { d: { type: T.type, et: [[T.chrono ? 'q' : 'd', T.consigne, T.s, 0, T.mouv, T.geste]] }, h: hote(), test: t, avant: S.tests };
  ambiance('');
  rayons('#2F6F84', '#3D8296', titre(T.titre, T.but), `<div class="row pop" style="gap:34px"><div>${dessinHote(X.h, 280)}</div><div class="carte col" style="width:500px;padding:26px 30px;gap:12px;text-align:left;color:var(--k);font-size:19px"><h2 class="row" style="gap:10px;font-size:29px">${img('t_' + T.type, 44)}Comment on fait ?</h2><p>${T.aide}</p><p style="font-size:17px"><b>Avant de commencer :</b> ${T.place}</p></div></div>`,
    `<button class="btn sec" onclick="records()">Pas maintenant</button><button class="btn" onclick="defiVa()">C’est parti !</button>`);
}
function testFin() {
  const T = TESTS[X.test];
  parle(T.chrono ? 'Et voilà !' : `Stop ! Combien de ${T.unite} ?`);
  bip([784, 659, 523]);
  if (T.chrono) return noter(Math.max(0, Math.floor(X.t)));
  X.n = essais(X.test).at(-1)?.n ?? 10;
  saisie();
}
const plusMoins = d => { X.n = Math.max(0, Math.min(200, X.n + d)); $('#nb').textContent = X.n; bip([d > 0 ? 659 : 494]); };
function saisie() {
  const T = TESTS[X.test], b = d => `<button class="btn sec" style="width:96px;height:96px;padding:0;font-size:34px" onclick="plusMoins(${d})" aria-label="${d > 0 ? 'Ajouter' : 'Enlever'} ${Math.abs(d)}">${d > 0 ? '+' : '−'}${Math.abs(d)}</button>`;
  ambiance('');
  rayons('#2F6F84', '#3D8296', titre(`Combien de ${T.unite} ?`, 'Mets le nombre que tu as compté. Pincette te croit sur parole.'),
    `<div class="row" style="gap:16px;color:var(--k)">${b(-5)}${b(-1)}<span id="nb" class="f titre" role="status" style="font-size:170px;width:330px;--o:7px">${X.n}</span>${b(1)}${b(5)}</div>`, '<button class="btn" onclick="noter(X.n)">C’est mon score !</button>');
}
// Un seul fanion par jour : le meilleur. « avant » sert à corriger une erreur de saisie
function noter(n) {
  const t = X.test, T = TESTS[t], j = jour(), deja = X.avant.find(e => e.t === t && e.j === j), autres = X.avant.filter(e => e.t === t), top = Math.max(...autres.map(e => e.n)), dernier = autres.sort((a, b) => a.j.localeCompare(b.j)).at(-1);
  S.tests = [...X.avant.filter(e => e !== deja), { j, t, n: Math.max(n, deja?.n || 0) }];
  sauver();
  const record = autres.length && n > top;
  ambiance('');
  rayons('#54406F', '#6B5688', titre(!autres.length ? 'Premier fanion planté !' : record ? 'Nouveau record !' : 'C’est noté !', !autres.length ? 'On recommence dans une semaine, pour voir ?' : record ? `${compte(n - top, T)} de plus que ton ancien record.` : n > dernier.n ? `${compte(n - dernier.n, T)} de plus que la dernière fois.` : 'Il y a des jours avec et des jours sans. Même pour les crabes.'),
    `<div class="row pop" style="gap:40px"><span class="saute3" style="display:block">${dessinHote(X.h, 300)}</span><span class="f titre" style="font-size:130px;--o:6px;white-space:nowrap">${compte(n, T)}</span></div>`,
    `<button class="btn sec" onclick="S.tests=X.avant;sauver();${T.chrono ? 'test(X.test)' : 'saisie()'}">${T.chrono ? 'Raté, je recommence' : 'Je me suis trompée'}</button><button class="btn" onclick="records()">Voir mes fanions</button>`);
  bip(record ? [523, 659, 784, 1047, 784, 1047, 1319] : [523, 659, 784]); lance(590, 420, record ? 90 : 30);
}
