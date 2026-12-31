/* ---------- Le modèle : l'héroïne choisie, dessinée et animée à partir des poses de gestes.js ---------- */
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
const dessinGeste = (() => {
let DECAL = 0; // De l’heure du geste à la vraie heure : souffle, vent et yeux ne suivent pas le rythme
const R = Math.PI / 180, ENCRE = '#3B2436', n1 = v => Math.round(v * 10) / 10;
const os = (o, a, l) => [o[0] + l * Math.sin(a * R), o[1] + l * Math.cos(a * R)], bosse = v => v <= 0 || v >= 1 ? 0 : Math.sin(Math.PI * v) ** 2, doux = v => v * v * (3 - 2 * v);
const K = { dos: 47, cou: 28, plie: .6, W: [2, 13], tete: .35 };
// La pose devient une liste de points
function squelette(g, P) {
  const f = g.v === 'f', W = K.W[+f], H = f ? 7 : 2, h = [0, 0], e = os(h, 180 - P.l, K.dos), n = os(e, g.cale ? P.n : 180 - P.l * (f ? 1 : K.plie) + P.k * -2.2 - (P.i || 0) * .5, K.cou);
  const L = 25 * (g.bras || 1), J = 31 * (g.jambe || 1), bout = (a, o, b, l) => { const u = os(o, a, l); return [o, u, os(u, b, l)]; };
  // Mains et pieds calés sur un point du décor : les angles s'en déduisent
  if (g.cale) {
    const vers = (o, q, j, l, s) => { const z = [q[j] - 100 - P.x, q[j + 1] - P.y], b = s * Math.acos(borne(Math.hypot(z[0] - o[0], z[1] - o[1]) / 2 / l, 0, 1)) / R, a = vise(o, z); return [a + b, a - b]; };
    P = { ...P, a: [...vers([e[0] + W, e[1] + 3], P.a, 0, L, -1), ...vers([e[0] - W, e[1] + 3], P.a, 2, L, -1)], c: [...vers([H, 0], P.c, 0, J, 1), ...vers([-H, 0], P.c, 2, J, 1)] };
  }
  const A = bout(P.a[0], [e[0] + W, e[1] + 3], P.a[1], L), B = bout(P.a[2], [e[0] - W, e[1] + 3], P.a[3], L), C = bout(P.c[0], [H, 0], P.c[1], J), D = bout(P.c[2], [-H, 0], P.c[3], J);
  const pied = (l, b, k, c) => { const plat = Math.abs(b) < 72 ? (f ? c * 38 : 90) + (f ? -c * 30 : -62) * k : b; return { a: plat, z: os(l[2], plat, 11) }; };
  const pose = (p, l, a) => a === undefined ? p : { a, z: os(l[2], a, 11) };
  const pc = pose(pied(C, P.c[1], P.p, 1), C, P.u), pd = pose(pied(D, P.c[3], P.q, -1), D, P.w), bas = Math.max(g.assis || 0, ...[C[1], C[2], D[1], D[2], pc.z, pd.z, A[2], B[2]].map(q => q[1]));
  const s = P.m < 0 ? Math.min(P.m, -.45) : Math.max(P.m, .45), ox = (g.e && !f ? 66 : 100) + P.x + P.dx, oy = g.cale ? P.y : 180 - bas - P.h;
  return { f, P, s, ox, sol: g.cale ? 174 : 184, oy, h, e, n, A, B, C, D, pc, pd, inc: g.cale ? P.i : (P.l * (f ? .8 : K.tete) + P.k * 1.6 + (P.i || 0)), monde: q => [ox + q[0] * s, oy + q[1]], local: q => [(q[0] - ox) / s, q[1] - oy] };
}
// Les 0,4 dernières secondes : de quoi faire traîner cheveux, écharpe et épée sans rien mémoriser d'une image à l'autre
const histoire = (g, t) => { const d = g.t * g.p.length, min = g.p.some(p => p.s) ? Math.floor(t / d) * d : -1e9; return Array.from({ length: 6 }, (_, i) => squelette(g, poseVive(g, Math.max(min, t - i * .045)))); };

// Calculé une fois par geste : qui lève le pied, qui reste planté
const piedX = (p, j) => p.x + 31 * (Math.sin(p.c[j] * R) + Math.sin(p.c[j + 1] * R)), portee = (p, j) => Math.cos(p.c[j] * R) + Math.cos(p.c[j + 1] * R);
function preparer(g) {
  if (g.pas) return g.pas;
  const l = g.p, n = l.length;
  g.coupe = l.some(p => p.s);
  g.tenue = l.some((p, i) => JSON.stringify(p) === JSON.stringify(l[(i + 1) % n]));
  g.pas = l.map((a, i) => {
    const b = l[(i + 1) % n], d = [0, 2].map(j => piedX(b, j) - piedX(a, j)), leve = (g.r ? d[0] >= d[1] : Math.abs(d[0]) + (d[0] > 0 ? 5 : 0) >= Math.abs(d[1]) + (d[1] > 0 ? 5 : 0)) ? 0 : 2, vol = a.h > 5 || b.h > 5 || a.s;
    return { d, leve, vol, sol: !vol && [a, b].every(p => Math.abs(portee(p, 0) - portee(p, 2)) < .45) };
  });
  const derive = m => g.pas.reduce((s, r, i) => s - (r.vol ? 0 : r.d[m >> i & 1 ? r.leve / 2 : 1 - r.leve / 2]), 0);
  // Sur place, le bon choix de pied d'appui est celui qui la ramène à son point de départ
  let mieux = 0;
  if (!g.r && n < 9 && g.pas.every(r => r.vol || r.sol)) for (let m = 1; m < 1 << n; m++) if (Math.abs(derive(m)) < Math.abs(derive(mieux)) - .5) mieux = m;
  let o = 0;
  g.pas.forEach((r, i) => { if (mieux >> i & 1) r.leve = 2 - r.leve; r.plante = 2 - r.leve; r.o = o; if (!r.vol) o -= r.d[r.plante / 2]; r.d = r.d[r.leve / 2]; });
  g.derive = o;
  return g.pas;
}
// Un geste « tenu » part avec un petit recul, dépasse, puis se pose ; un geste continu coule d'une pose à l'autre
const elan = (v, f) => doux(Math.min(1, v / .62)) - .07 * f * bosse(v / .3) + .13 * f * bosse((v - .42) / .58);
function poseVive(g, t) {
  if (g.cale) { // d'une pose à l'autre, sans élan ni pied levé
    const n = g.p.length, u = (t / g.t % n + n) % n, a = g.p[Math.floor(u)], b = g.p[(Math.floor(u) + 1) % n], v = doux(u % 1), m = (x, y) => Array.isArray(x) ? x.map((z, j) => m(z, y[j])) : x + (y - x) * v;
    return { ...Object.fromEntries(Object.keys(a).map(c => [c, m(a[c], b[c])])), dx: 0 };
  }
  const l = g.p, n = l.length, T = g.t, pas = preparer(g), pos = r => { const u = (((t - r) / T) % n + n) % n, i = Math.floor(u); return [i, u - i]; };
  const lire = (q, r = 0, f = 1) => {
    const [i, v] = pos(r), a = q(l[i]), b = q(l[(i + 1) % n]);
    if (l[i].s) return a;
    if (g.tenue) return a + (b - a) * elan(v, f);
    // Un geste qui se coupe ne dépasse jamais ses poses : pas de glissade au départ ni à l'arrivée
    const net = m => g.coupe ? borne(m, Math.min(0, 3 * (b - a)), Math.max(0, 3 * (b - a))) : m;
    const w = v * v, x = w * v, ma = net((b - q(l[(i + n - 1) % n])) / 2), mb = net((q(l[(i + 2) % n]) - a) / 2);
    return a * (2 * x - 3 * w + 1) + ma * (x - 2 * w + v) + b * (3 * w - 2 * x) + mb * (x - w);
  };
  const [i, v] = pos(0), a = l[i], b = l[(i + 1) % n], q = pas[i], r1 = Math.min(.07, T * .12), r2 = Math.min(.13, T * .22), souffle = g.tenue ? Math.sin((t + DECAL) * 2.6) : 0;
  const P = { l: lire(p => p.l, 0, .6) + souffle, a: [0, 1, 2, 3].map(j => lire(p => p.a[j], j % 2 ? r2 : r1) + souffle * 1.6), c: [0, 1, 2, 3].map(j => lire(p => p.c[j], 0, .3)), x: lire(p => p.x, 0, .3), dx: 0, sol: 0 };
  for (const c of 'mkpq') P[c] = lire(p => p[c], 0, 0);
  for (const c of 'iuw') if (a[c] !== undefined) P[c] = lire(p => p[c], 0, 0);
  if (a.e !== undefined || b.e !== undefined) P.e = lire(p => p.e ?? p.a[1], r2);
  // Le saut : une vraie parabole, poussée comprise
  P.h = a.h === b.h ? a.h : a.h < b.h ? a.h + (b.h - a.h) * (v < .22 ? 0 : 1 - (1 - (v - .22) / .78) ** 2) : v > .78 ? b.h : a.h + (b.h - a.h) * (v / .78) ** 2;
  if (q.vol) P.dx = q.o;
  else {
    P.dx = q.o - (piedX(P, q.plante) - piedX(a, q.plante));
    if (q.sol) { const k = bosse(v / (g.tenue ? .62 : 1)) * Math.min(1, Math.abs(q.d) / 34), c = g.v === 'f' ? Math.sign(P.c[q.leve]) * .6 : 1; P.c[q.leve] += 15 * k * c; P.c[q.leve + 1] -= 30 * k * c; }
  }
  // Ça danse : un petit rebond des genoux à chaque temps
  if (g.b && !q.vol) { const k = 15 * bosse(v); P.c[0] += k; P.c[1] -= k; P.c[2] -= k; P.c[3] += k; }
  if (g.r) { P.sol = P.dx + Math.floor(t / T / n) * g.derive; P.dx = 0; } else P.dx -= g.derive * (i + v) / n;
  if (g.coupe || g.fixe) P.dx = 0; // ce geste règle lui-même ses pas
  // Le dernier contact avec le sol : âge, force, saut ou non, pieds posés
  const choc = (j, k) => {
    const z = l[j], y = l[(j + 1) % n], p = pas[j], autre = 2 - p.leve, auSol = p => portee(y, p) >= portee(y, 2 - p) - .3;
    if (z.h - y.h > 5) return [(v + k - .78) * T, 1, 1, [0, 2].filter(auSol)];
    if (p.vol || g.r || Math.abs(p.d) <= 24) return [-1];
    // Le pied qui se pose : celui qui a bougé, sinon l'autre s'il redescend
    const pied = auSol(p.leve) ? p.leve : portee(z, autre) < portee(z, p.leve) - .3 ? autre : -1;
    return pied < 0 ? [-1] : [(v + k - (g.tenue ? .6 : .95)) * T, .5, 0, [pied]];
  };
  const c0 = choc(i, 0), c = c0[0] >= 0 ? c0 : choc((i + n - 1) % n, 1);
  P.choc = c[0] >= 0 && c[0] < .5 ? c : null;
  return P;
}
// Une chaîne souple (mèche, natte, bout d'écharpe) : chaque maillon vise où était l'attache juste avant
function chaine(H, attache, dirs, l, t, traine = 1.1, vent = 0) {
  const S = H[0], g = Math.sign(S.s), p = i => S.local(H[i].monde(attache(H[i]))), c = [p(0)];
  dirs.forEach((a, i) => { const b = (a + vent * Math.sin((t + DECAL) * 5 - i * .9)) * R, q = p(Math.min(i + 1, 5)), x = l * Math.sin(b) + (q[0] - c[0][0]) * traine * .6, y = l * Math.cos(b) + (q[1] - c[0][1]) * traine * .6, d = Math.hypot(x, y) || 1, o = c[i]; c.push([o[0] + x / d * l, Math.min(o[1] + y / d * l, S.sol - S.oy)]); });
  return c;
}
const tombe = (P, d) => d.map(a => a * (1 - .8 * borne((P.l - 20) / 70, 0, 1))); // buste penché : l'écharpe pend
// Tout est tracé en petits segments : Safari n'a jamais de courbe plate à effacer
const lisse = (p, k = 3) => {
  const r = [], n = p.length - 1;
  for (let i = 0; i < n; i++) {
    const b = p[i], c = p[i + 1], a = p[i ? i - 1 : 0], d = p[i + 2 > n ? n : i + 2];
    r.push(b);
    for (let j = 1; j < k; j++) { const t = j / k, f = x => b[x] + .5 * t * (c[x] - a[x] + t * (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x] + t * (3 * (b[x] - c[x]) + d[x] - a[x]))); r.push([f(0), f(1)]); }
  }
  r.push(p[n]);
  return r;
};
const M = p => { let s = 'M' + n1(p[0][0]) + ' ' + n1(p[0][1]); for (let i = 1; i < p.length; i++) s += 'L' + n1(p[i][0]) + ' ' + n1(p[i][1]); return s; }, Z = p => M(p) + 'Z';
const arc = (o, r, a, b, k = 6) => { // un seul calcul d'angle, puis on tourne
  const u = (b - a) / k * R, cu = Math.cos(u), su = Math.sin(u), l = []; let x = r * Math.sin(a * R), y = r * Math.cos(a * R);
  for (let i = 0; i <= k; i++) { l.push([o[0] + x, o[1] + y]); const z = x * cu + y * su; y = y * cu - x * su; x = z; }
  return l;
};
const capsule = (a, b, r, s = r) => { const d = Math.atan2(b[0] - a[0], b[1] - a[1]) / R; return Z([...arc(a, r, d + 90, d + 270), ...arc(b, s, d - 90, d + 90)]); };
function ruban(c, larg, rond = 1) {
  const n = c.length - 1, l = i => { const x = i / n * (larg.length - 1), k = Math.min(Math.floor(x), larg.length - 2); return larg[k] + (larg[k + 1] - larg[k]) * (x - k); };
  const cote = s => c.map((q, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] + s * (b[1] - a[1]) / d * l(i), q[1] - s * (b[0] - a[0]) / d * l(i)]; });
  const dir = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]) / R, fin = dir(c[n - 1], c[n]), deb = dir(c[0], c[1]);
  return Z([...cote(1), ...(rond ? arc(c[n], l(n), fin + 90, fin - 90).slice(1, -1) : []), ...cote(-1).reverse(), ...(rond === 1 ? arc(c[0], l(0), deb - 90, deb - 270).slice(1, -1) : [])]);
}
const plein = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`, trait = (d, c, w, x = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const forme = (d, c, w = 5) => `<path d="${d}" fill="${c}" stroke="${ENCRE}" stroke-width="${w}" paint-order="stroke"/>`; // le contour passe dessous : pas de trait à l'intérieur des plis

// Les volumes : lumière en haut et devant, ombre dessous
const FIN = [['#5E2A18', '#F08A5E', '#FFE3C8'], ['#1E0F12', '#F9D36B', '#CF8B62'], ['#A86E1E', '#B57AD2', '#FFE8CE'], ['#1C131B', '#8ADCDD', '#FFDDBB']]; // cheveux sombres, écharpe claire, peau claire
const vise = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]) / R;
const volume = (a, b, r, sombre, clair) => { const n = vise(a, b) + 90, k = borne((Math.sin(n * R) * .6 - Math.cos(n * R)) * 3, -1, 1), l = (v, c, w, x) => trait(M([os(a, n, v * k), os(b, n, v * k)]), c, w, x); return l(-r * .52, sombre, r * .82) + l(r * .56, clair, r * .26, 'opacity=".85"'); };
const decale = (c, v) => { const n = c.length - 1; return c.map((q, i) => { const a = c[i ? i - 1 : 0], b = c[i < n ? i + 1 : n], x = b[0] - a[0], y = b[1] - a[1], k = (typeof v === 'function' ? v(i / n) : v) / (Math.hypot(x, y) || 1); return [q[0] + y * k, q[1] - x * k]; }); };
const feuille = (o, a, l) => Z(lisse([o, os(os(o, a, l * .45), a + 90, l * .3), os(o, a, l), os(os(o, a, l * .45), a - 90, l * .3), o], 2));
const points = (l, r, c, x) => trait(l.map(p => `M${n1(p[0])} ${n1(p[1])}h.1`).join(''), c, 2 * r, x); // plusieurs points en un seul tracé
const rond = (p, r, c, x = '') => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="${c}" ${x}/>`;

// Les effets : écrasement, poussière, traînée, regard
function ecrase(H) {
  const P = H[0].P, vy = Math.abs(P.h - H[1].P.h) / .045, c = P.choc;
  let s = P.h > 1 ? Math.min(.07, vy * .0005) : 0;
  if (c) s -= (c[2] ? .13 : .035) * Math.sin(Math.min(1, c[0] / .3) * Math.PI) * Math.exp(-c[0] * 2);
  const x = H[0].ox;
  return Math.abs(s) < .002 ? '' : `transform="translate(${n1(x)} 186) scale(${(1 - s * .8).toFixed(3)} ${(1 + s).toFixed(3)}) translate(${n1(-x)} -186)"`;
}
function poussiere(H) {
  const S = H[0], q = S.P.choc;
  if (!q) return '';
  const k = q[0] / .5, pieds = q[3].map(j => S[j ? 'D' : 'C'][2]), o = (1 - k) * .9, r = 4 + 7 * k;
  return `<g fill="#C9A878" opacity="${o.toFixed(2)}">${pieds.map((p, j) => { const [x] = S.monde(p), v = q[2] ? [j ? -1 : 1] : [1, -1]; return v.map(s => { const u = q[2] ? Math.sign(x - S.ox) || s : s; return [[16, 0, 1], [27, 3, .7], [9, 7, .6]].map(([a, b, z]) => `<circle cx="${n1(x + u * (6 + a * Math.sqrt(k) * (.5 + q[1])))}" cy="${n1(184 - b * k * 1.5)}" r="${n1(r * z * (.5 + q[1] * .5))}"/>`).join(''); }).join(''); }).join('')}</g>`;
}
const lameA = P => P.e ?? P.a[1], pointe = (S, l = 50) => os(S.A[2], lameA(S.P), l);
function trainee(g, H) {
  if (g.e !== 1) return '';
  const p = [0, 1, 2, 3, 4].map(i => H[i].monde(pointe(H[i])));
  const a0 = lameA(H[0].P) * R, d = [Math.sin(a0), Math.cos(a0)], fauche = Math.abs((p[0][0] - p[3][0]) * d[1] - (p[0][1] - p[3][1]) * d[0]);
  let s = '';
  if (fauche > 14) {
    const m = [0, 1, 2, 3, 4].map(i => H[i].monde(pointe(H[i], 26)));
    s = plein(Z([...lisse(p), ...lisse(m).reverse()]), '#8FC7E8', 'opacity=".38"') + trait(M(lisse(p)), '#FFFFFF', 3, 'opacity=".9"') + trait(M(lisse(p)), '#5AA3CC', 1.2);
  }
  // Le coup porté : trois traits de vitesse et un éclat à la pointe
  const a = H[0].P.x - H[2].P.x;
  if (a > 3) { const q = H[0].monde(H[0].e); s += [[-16, 30], [4, 40], [24, 26]].map(([y, l]) => trait(`M${n1(q[0] - 20)} ${n1(q[1] + y)}h${n1(-Math.min(l, a * 3))}`, '#5AA3CC', 3, 'opacity=".7"')).join(''); }
  const c = H[0].P.choc;
  if (c && !c[2] && !c[3][0] && H[0].P.x > 20 && c[0] < .16) { const r = 5 + 9 * bosse(.25 + c[0] * 3.4), z = p[0]; s += `<path d="${Z([...Array(16)].map((_, i) => os(z, i * 22.5, i % 2 ? r * .42 : r * (i % 4 ? .75 : 1.2))))}" fill="#FFDE8E" stroke="${ENCRE}" stroke-width="2"/>`; }
  return s;
}
// Pour les gestes qui avancent : le sol défile à la vitesse exacte du pied posé
const cailloux = (g, P) => g.r ? `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => { const x = ((i * 53 - P.sol) % 265 + 265) % 265 - 28; return `<path d="M${n1(x)} 190h${9 + i % 3 * 5}" stroke="#A77F55" stroke-width="3"/>`; }).join('')}</g>` : '';
const cligne = t => (t % 3.4) < .13;

// Le personnage
// peau, ombre, joue, cheveux, reflet, écharpe, écharpe foncée, iris
const ALLURE = [['#F4C6A0', '#DE9C78', '#E8806A', '#8E4526', '#C27242', '#D2452F', '#8F2A2C', '#5B3420'], ['#A7653F', '#7F4629', '#C2593F', '#38211F', '#6B4138', '#E8A92B', '#A8701A', '#3A2018'], ['#F8D0A8', '#E3A67C', '#EE8F78', '#DFA13B', '#F7D27C', '#8545A6', '#55286F', '#3F82B4'], ['#F1C096', '#D79A70', '#E98570', '#34252F', '#6B5063', '#4FB3BC', '#2A7580', '#4A2C1E']];
const DEVANT = [
  ['M-17 7C-23-8-15-25 3-24C15-24 22-14 20-3C16-7 14-10 11-15C7-9 0-6-7-6C-8-1-9 3-10 7C-12 10-15 10-17 7Z', 'M-19 5C-24-10-14-25 1-24C15-25 23-10 19 5C17 7 15 5 15 1C14-4 12-9 8-13C3-7-6-5-13-5C-14-1-14 2-15 5C-16 7-18 7-19 5Z'],
  ['M-17 5C-22-10-14-23 2-23C14-23 20-14 19-4C14-13 6-16-1-13C-8-10-11-5-12 4C-13 7-16 8-17 5Z', 'M-19 3C-23-10-13-23 0-23C13-23 23-10 19 3C17 5 16 2 15-2C12-10 6-14 0-15C-6-14-12-10-15-2C-16 2-17 5-19 3Z'],
  ['M-18 10C-24-8-15-25 3-24C16-24 23-11 20 5C17 0 15-7 10-15C7-7-2-4-8-2C-9 3-10 8-12 12C-14 13-17 13-18 10Z', 'M-19 11C-25-8-14-25 0-24C14-25 25-8 19 11C17 13 15 11 15 6C14-2 8-8 2-15C-5-8-13-3-15 6C-15 11-17 13-19 11Z'],
  ['M-19 14C-25-8-15-25 3-24C16-24 22-12 19-1C14-7 9-11 6-16C2-8-5-4-9 3C-10 9-11 14-13 17C-16 18-18 17-19 14Z', 'M-20 15C-25-8-14-25 0-24C14-25 25-8 20 15C18 17 15 15 15 8C14 0 10-9 6-15C0-7-9-4-14 1C-14 7-15 13-16 16C-18 18-20 18-20 15Z']
];
const NUAGE = Z([...Array(60)].map((_, i) => os([0, 0], i * 6, .94 + .16 * Math.abs(Math.sin(i * 6 * 3.5 * R)))));
// Le visage : ombres portées, grands yeux, mèches
const MECHES = [
  ['M-14 3Q-17-8-9-18M-11 1Q-12-6-6-13M-2-22Q-9-19-12-12M3-21Q8-19 10-15M7-22Q15-18 17-9', 'M-15 1Q-18-9-10-19M-4-22Q-10-17-10-10M3-22Q9-19 11-14M9-21Q17-15 17-5'],
  ['M-13 2Q-14-8-6-14M-9-2Q-9-10 0-15M4-22Q-6-20-12-12M9-21Q15-15 16-8M6-16Q12-14 16-9', 'M-15 0Q-15-10-6-16M-4-22Q-12-18-15-10M4-22Q12-18 15-10M15 0Q15-10 6-16'],
  ['M-15 7Q-18-8-9-18M-11 5Q-13-6-5-13M1-22Q-8-18-11-9M6-22Q14-18 17-7M4-20Q10-17 12-13', 'M-16 7Q-20-8-10-19M-3-22Q-11-16-13-7M5-22Q13-17 15-7M16 7Q20-8 10-19'],
  ['M-15 12Q-20-8-9-19M-12 9Q-13-5-3-14M0-22Q-10-18-14-6M7-21Q14-17 16-7M5-20Q9-15 14-11', 'M-17 12Q-21-8-10-20M-2-22Q-12-16-15-4M7-22Q14-16 16-4M17 12Q21-8 11-19']
];
function visage(f, look, mood, ferme, regard) {
  const [peau, ombre, joue, poil, reflet, , , iris] = ALLURE[look], [poil2, , clair] = FIN[look], yeux = f ? [[-7.6, 2], [7.6, 2]] : [[2.4, 2.4], [13.6, 2.4]], sourc = look === 2 ? '#A56F22' : look === 1 ? '#1E0F12' : poil;
  const oeil = ([x, y], j) => {
    const k = !f && j ? .8 : 1, w = 3.9 * k, gx = x + regard[0] * 1.4, gy = y + .3 + regard[1], cil = f && !j ? -1 : 1, plisse = mood === 'feroce' ? 1.4 : mood === 'concentre' ? .8 : 0;
    if (ferme) return trait(mood === 'joie' ? `M${n1(x - w)} ${y + 1.8}Q${x} ${y - 5.5} ${n1(x + w)} ${y + 1.8}` : `M${n1(x - w)} ${y}Q${x} ${y + 3.4} ${n1(x + w)} ${y}`, ENCRE, 2.4) + trait(`M${n1(x + cil * w)} ${mood === 'joie' ? y + 1.8 : y}l${cil * 2} ${mood === 'joie' ? 1 : -1.2}`, ENCRE, 1.5);
    return `<ellipse cx="${x}" cy="${y}" rx="${n1(w)}" ry="5" fill="#FFFDF6"/><ellipse cx="${n1(gx)}" cy="${n1(gy)}" rx="${n1(3.1 * k)}" ry="3.900" fill="${iris}"/><path d="M${n1(gx - 2.3 * k)} ${n1(gy + 1.4)}Q${n1(gx)} ${n1(gy + 5)} ${n1(gx + 2.3 * k)} ${n1(gy + 1.4)}" stroke="${look === 2 ? '#9AD3F2' : '#C98A52'}" stroke-width="1.300"/><ellipse cx="${n1(gx)}" cy="${n1(gy + .1)}" rx="${n1(1.8 * k)}" ry="2.200" fill="#1A0E16"/>${rond([gx + 1.2 * k, gy - 1.7], 1.3, '#fff')}${rond([gx - 1.2 * k, gy + 1.7], .7, '#fff', 'opacity=".9"')}`
      + (mood === 'blasee' ? plein(`M${n1(x - w - .8)} ${y + .4}Q${x} ${y - 10} ${n1(x + w + .8)} ${y + .4}Z`, peau) + trait(`M${n1(x - w - .4)} ${y + .4}h${n1(2 * w + .8)}`, ENCRE, 2) : trait(`M${n1(x - w - .4)} ${n1(y - 1.6 + (cil > 0 ? 0 : plisse * -.4))}Q${n1(x)} ${n1(y - 7.4 + plisse * 1.6)} ${n1(x + w + .2)} ${n1(y - 1.8)}`, ENCRE, 1.9) + trait(`M${n1(x + cil * (w + .3))} ${n1(y - 1.9)}l${cil * 1.6} -1.5`, ENCRE, 1.3));
  };
  const sourcil = ([x, y], j) => { const c = f ? (j ? -1 : 1) : 1, k = !f && j ? .8 : 1, p = { feroce: 1.5, joie: -1.6, blasee: 0 }[mood] ?? -.6, h = { feroce: -8.6, joie: -11, blasee: j ? -8 : -10.500 }[mood] ?? -10.4; return plein(`M${n1(x - 4.4 * k)} ${n1(y + h - p * c + .8)}Q${x} ${n1(y + h - 2.4)} ${n1(x + 4.4 * k)} ${n1(y + h + p * c)}Q${x} ${n1(y + h + .6)} ${n1(x - 4.4 * k)} ${n1(y + h - p * c + .8)}Z`, sourc, `stroke="${sourc}" stroke-width="1"`); };
  const bx = f ? 0 : 9, b = { joie: `<path d="M${bx - 5.5} 9.500Q${bx} 11.500 ${bx + 5.5} 9.500Q${bx + 4} 17 ${bx} 17Q${bx - 4} 17 ${bx - 5.5} 9.500Z" fill="#7E2430" stroke="${ENCRE}" stroke-width="1.600"/><path d="M${bx - 4.2} 10.700Q${bx} 12.200 ${bx + 4.2} 10.700L${bx + 3} 12.400Q${bx} 13.300 ${bx - 3} 12.400Z" fill="#fff"/><path d="M${bx - 2.8} 15.300Q${bx} 13.300 ${bx + 2.8} 15.300Q${bx} 17 ${bx - 2.8} 15.300Z" fill="#E77C82"/>`, feroce: `<path d="M${bx - 5} 10.500Q${bx + 1} 13 ${bx + 5.5} 9Q${bx + 4} 15 ${bx} 15Q${bx - 4} 14.500 ${bx - 5} 10.500Z" fill="#fff" stroke="${ENCRE}" stroke-width="1.600"/><path d="M${bx - 3.6} 12.700Q${bx + 1} 13.700 ${bx + 4} 11.800" stroke="#C9B9C2" stroke-width=".9"/>`, blasee: trait(`M${bx - 4} 12L${bx + 4} 11`, ENCRE, 1.9), concentre: trait(`M${bx - 3} 12Q${bx + 1} 12.800 ${bx + 4} 10.500`, ENCRE, 1.9) }[mood] || trait(`M${bx - 5} 10.800Q${bx + 1} 15 ${bx + 5} 9.800`, ENCRE, 1.9);
  const peauD = f ? 'M-18-3C-18 11-9 20 0 20C9 20 18 11 18-3C18-15 10-20 0-20C-10-20-18-15-18-3Z' : 'M-15-4C-16 10-6 20 5 20C14 20 19 11 19 1C19-14 10-20 0-20C-10-20-15-14-15-4Z';
  const bas = f ? 'M-17.500 1C-16 12-8 19.500 0 19.500C8 19.500 16 12 17.500 1C15 9 8 15.500 0 15.500C-8 15.500-15 9-17.500 1Z' : 'M-14.500-4C-15.500 9-6 19.500 5 19.500C10.500 19.500 14 17.500 16 14C11 16.500 2 16-3 10C-6 6-6-1-6-8Z';
  const oreille = f ? [-18, 18].map(x => `<circle cx="${x}" cy="4" r="4.500" fill="${peau}" stroke="${ENCRE}" stroke-width="2.200"/><path d="M${x - 1.5} 3Q${x} 1.500 ${x + 1.5} 3.500" stroke="${ombre}" stroke-width="1.300"/>`).join('') : '';
  const taches = look ? '' : points(f ? [[-9, 7.500], [-6, 8.500], [6, 8.500], [9, 7.500]] : [[.500, 8.500], [3.500, 7.800], [13.500, 7.800]], .6, '#B9683F', 'opacity=".8"');
  return `${oreille}${forme(peauD, peau, 4.4)}${plein(bas, ombre, 'opacity=".55"')}<path d="${DEVANT[look][+f]}" transform="translate(${f ? 0 : 1.5} 3.200) scale(${f ? .92 : .86} .96)" fill="${ombre}" opacity=".7"/>${f ? '' : `<ellipse cx="-10" cy="5" rx="4" ry="5.200" fill="${peau}" stroke="${ENCRE}" stroke-width="2"/>` + trait('M-12 3.500Q-9.500 1.500-8.500 4Q-10.500 5-9.500 7.500', ombre, 1.4) + rond([-10.200, 11.400], 1.3, '#F0C36A', `stroke="${ENCRE}" stroke-width=".8"`)}
  ${[[f ? -11.5 : -.5, 1], [f ? 11.5 : 15.6, f ? 1 : .6]].map(([x, k]) => `<ellipse cx="${x}" cy="9.500" rx="${n1(4.6 * k)}" ry="2.900" fill="${joue}" opacity=".3"/><ellipse cx="${x}" cy="9.700" rx="${n1(2.8 * k)}" ry="1.700" fill="${joue}" opacity=".4"/>`).join('')}${taches}
  ${yeux.map(oeil).join('')}${yeux.map(sourcil).join('')}${trait(f ? 'M-1.800 6.800Q0 8.600 1.800 6.800' : 'M9.500 6.800Q11.500 8 12.400 6', ombre, 1.7)}${rond(f ? [.4, 5] : [11, 5], .9, clair)}${b}${mood === 'joie' || mood === 'feroce' ? '' : trait(`M${bx - 1.5} 15.500Q${bx + .5} 16.300 ${bx + 2.5} 15.200`, ombre, 1.2)}
  <path d="${DEVANT[look][+f]}" fill="${poil}" stroke="${ENCRE}" stroke-width="2.600"/>${trait(MECHES[look][+f], poil2, 1.2, 'opacity=".85"')}${trait(f ? 'M-13-10Q-9-19 0-20' : 'M-13-9Q-10-18-1-20', reflet, 2.6)}${trait(f ? 'M5-19.500Q12-17 14.500-10' : 'M4.500-20Q11-19 14.500-13.500', reflet, 1.8)}${trait(f ? 'M-8-10Q-6-15-1-17' : 'M-9-7Q-7-14-1-16.500', reflet, 1.1, 'opacity=".8"')}${look === 1 ? trait(f ? 'M0-22L0-15' : 'M4-22L7-14.500', ENCRE, 1.4) : ''}
  ${look === 3 ? `<g transform="translate(${f ? 13 : 9} -18)">${[[3.8, 3.9, ENCRE], [3.8, 3.2, '#7FD3F0'], [4.4, 1.1, '#C8F0FC']].map(([d, r, c]) => points([0, 1, 2, 3, 4].map(i => os([0, 0], i * 72, d)), r, c)).join('')}<circle r="2.300" fill="#FFDE8E" stroke="#C48A2E" stroke-width=".8"/></g>` : ''}`;
}
// Le visage change peu : chaque expression n'est calculée qu'une fois
const VISAGE = {};
const tetes = (f, look, mood, ferme, [x, y]) => { x = Math.round(x * 4) / 4; return VISAGE[[f, look, mood, ferme, x, y]] ??= visage(f, look, mood, ferme, [x, y]); };
const humeur = (g, P) => g.tire ? 'sourire' : P.h > 9 ? 'joie' : g.e === 1 ? P.c[0] > 60 || P.a[1] < 95 && P.a[0] > 70 ? 'feroce' : 'concentre' : P.l > 85 ? 'blasee' : g.v === 'f' && g.t < .5 ? (P.a[0] > 105 ? 'joie' : 'sourire') : P.c[0] > 70 ? 'concentre' : 'sourire';
const tire = (g, S, t) => {
  if (!g.tire) return '';
  const [a, b, w, c, d] = g.tire(S, os), l = M([a, b]) + (c ? M([c, d]) : ''), o = calme ? .7 : .6 + .2 * Math.sin(t * 2.6);
  return `<g opacity="${o.toFixed(2)}">${trait(l, '#FFB347', w + 9, 'opacity=".45"') + trait(l, '#FF7A1A', w)}</g>`;
};
function figure(g, H, look, t) {
  const S = H[0], { f, P, s, h, e } = S, [peau, ombre, , poil, reflet, tissu, tissu2] = ALLURE[look], dosVu = f && s < 0, [poil2, tissu1] = FIN[look];
  const BLEU = '#4A58A0', NUIT = '#36407C', OR = '#D9A650', CREME = '#C9AE8C', CUIR = '#7E4A2A', CUIR2 = '#5E3520';
  // Buste : une colonne souple, une taille et des épaules
  const mil = [(h[0] + e[0]) / 2 - P.k * Math.cos(P.l * R), (h[1] + e[1]) / 2 - P.k * Math.sin(P.l * R)], dos = [0, 1, 2, 3, 4, 5, 6].map(i => i / 6).map(k => [0, 1].map(j => (1 - k) ** 2 * h[j] + 2 * k * (1 - k) * mil[j] + k * k * e[j]));
  const au = (i, v) => { const a = dos[Math.max(0, i - 1)], b = dos[Math.min(6, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [dos[i][0] - v * (b[1] - a[1]) / d, dos[i][1] + v * (b[0] - a[0]) / d]; };
  const larg = f ? [12, 12.5, 14.5, 10] : [10, 11, 11.5, 8.5];
  // Jambe : culotte bouffante, revers de laine, botte, semelle
  const jambe = (l, p, fond) => {
    const [a, b, c] = l, m = k => [0, 1].map(j => b[j] + (c[j] - b[j]) * k), d = p.a, tibia = P.c[l === S.C ? 1 : 3];
    const pied = f ? capsule(c, os(c, d, 7), 6.4, 7) : Z([os(os(c, d, -6.5), d + 90, 3), os(os(c, d, -7), d - 90, 6), os(os(c, d, 14), d - 90, 6), os(os(c, d, 15.5), d - 90, 2), os(os(c, d, 12), d + 90, 2.2), os(os(c, d, 5), d + 90, 4.5)]);
    const talon = f ? '' : trait(M([os(os(c, d, -6.5), d - 90, 5.6), os(os(c, d, 14), d - 90, 5.6)]), '#3A2016', 3);
    return forme(pied, fond ? CUIR2 : CUIR) + talon + forme(capsule(m(.35), c, 6.3, 5.8), fond ? CUIR2 : CUIR) + forme(capsule(a, b, 8.6, 8) + capsule(b, m(.22), 8, 7), fond ? '#553A2E' : '#6F4C39') + forme(capsule(os(m(.38), tibia + 90, 4.5), os(m(.38), tibia - 90, 4.5), 3.6), fond ? '#A98C6C' : '#E3C8A2', 4.2)
      + jambeFine(a, b, c, m, d, tibia, fond);
  };
  const jambeFine = (a, b, c, m, d, tib, fond) => {
    const [o, l] = fond ? ['#3F2A21', '#6F4C39'] : ['#543628', '#93694C'], [o2, l2] = fond ? ['#43240F', '#7E4A2A'] : [CUIR2, '#B4733F'], cu = vise(a, b), pli = (x, y, z) => M(lisse([os(os(b, cu, x), cu + 90, 6.5), os(os(b, cu, x + z), cu + 90, 1), os(os(b, cu, x + z * .4), cu + 90, -y)]));
    const lacet = k => M([os(m(k), tib + 90, .6), os(m(k + .08), tib + 90, 5.4)]) + M([os(m(k + .08), tib + 90, .6), os(m(k), tib + 90, 5.4)]);
    return volume(a, b, 8.4, o, l) + volume(b, m(.16), 7.4, o, l) + trait(pli(-9, 2, 3) + pli(-4, 3, 4), ENCRE, 1.3, 'opacity=".6"')
      + volume(m(.52), m(.95), 6, o2, l2) + trait(M([os(os(c, d, 5), d - 90, -2.5), os(os(c, d, 13), d - 90, 1.5)]), l2, 1.8) + (f ? '' : trait(M([os(os(c, d, 9), d + 90, 3), os(os(c, d, 8), d - 90, 4)]), o2, 1.3))
      + (dosVu ? '' : trait(lacet(.72) + lacet(.84), '#EBD3A6', 1.3)) + (fond || dosVu ? '' : trait(M([os(m(.6), tib + 90, 6), os(m(.6), tib - 90, 6)]), CUIR2, 3.4) + (([x, y]) => `<rect x="${n1(x - 2.2)}" y="${n1(y - 2.2)}" width="4.400" height="4.400" rx="1" fill="${CUIR2}" stroke="${OR}" stroke-width="1.500"/>`)(os(m(.6), tib + 90, 2.5)))
      + points([-5, -1.7, 1.7, 5].map((v, i) => os(m(i % 2 ? .4 : .36), tib + 90, v)), 2.6, fond ? '#BFA283' : '#F6E6C9') + trait(M([os(m(.47), tib + 90, 5), os(m(.47), tib - 90, 5)]), fond ? '#7F674C' : '#BE9D74', 1.4);
  };
  // Pan de manteau : il suit la cuisse avec un peu de retard
  const pan = (j, o, fond) => {
    const retard = borne((H[2].P.c[j] - P.c[j]) * .35 + (H[2].ox - S.ox) * .6 / s, -24, 24) + borne((S.P.h - H[2].P.h) * -.8, -14, 14) * (o < 0 ? -1 : 1), a = P.c[j] * .92 + (f ? o * 6 : o < 0 ? -9 : 5) + retard * .6, z = [h[0] + o * (f ? 7 : 3), h[1] - 3], L = 29, w = 13;
    const q = (u, v) => os(os(z, a, u), a + 90, v), d = Z(lisse([q(-8, 0), q(-3, -8), q(12, -10.5), q(L, -w), q(L + 2.5, 0), q(L, w), q(12, 10.5), q(-3, 8), q(-8, 0)]));
    return forme(d, fond ? NUIT : BLEU) + trait(M(lisse([q(L - 4, -w + 2), q(L - 1.8, 0), q(L - 4, w - 2)])), OR, 2.6) + panFin(q, L, w, a, fond);
  };
  const panFin = (q, L, w, a, fond) => {
    const or = fond ? '#A47E42' : '#F0C36A', tige = lisse([q(L - 5, 6), q(L - 10, 1), q(L - 17, 2), q(L - 22, 6)]);
    return plein(Z(lisse([q(-2, -7), q(12, -9.5), q(L - 4, -w + 2.5), q(L - 4, -w + 7), q(13, -5), q(-2, -7)])), fond ? '#262B57' : NUIT, 'opacity=".85"') + trait(M(lisse([q(2, 1), q(12, -2), q(L - 5, -3)])), fond ? '#262B57' : NUIT, 1.8) + trait(M(lisse([q(-2, 6), q(11, 8.6), q(L - 6, w - 2.8)])), fond ? '#4A58A0' : '#7484CC', 1.8)
      + trait(M(tige), or, 1.2) + plein([[8, 5, 60], [11, 1.5, -40], [14, 1, 50], [18, 2.5, -35], [21, 5.5, 30]].map(([u, v, r]) => feuille(q(L - u, v), a + 180 + r, 5.6)).join(''), or) + points([q(L - 7, -6), q(L - 11, -7)], 1.2, or);
  };
  const fond = (() => { const a = [P.c[0], P.c[2]].map(x => x * .9), g1 = Math.max(...a) + 6, g0 = Math.min(...a) - 12; return g1 - g0 < 150 ? forme(Z([h, ...arc([h[0], h[1] - 2], 28, g0, g1, 6)]), '#262B57') : ''; })();
  // Bras : manche, parement, main
  const bras = (l, c, a, arme, bout) => {
    const [o, u, v] = l, m = k => [0, 1].map(j => u[j] + (v[j] - u[j]) * k), pouce = os(v, a + (f ? (v[0] < 0 ? 62 : -62) : 75), 7);
    return forme(capsule(v, os(v, a, 4), 5.2, 4.6) + (arme ? '' : capsule(v, pouce, 2.8, 2.2)), peau, 4.6) + forme((bout ? '' : capsule(o, u, 6.6, 6.2)) + capsule(u, m(.6), 6.2, 6.4), c) + forme(Z([os(m(.5), a + 90, 6.4), os(m(.74), a + 90, 7.6), os(m(.74), a - 90, 7.6), os(m(.5), a - 90, 6.4)]), CREME, 4.4) + trait(M([os(m(.52), a + 90, 5.6), os(m(.52), a - 90, 5.6)]), OR, 1.8) + brasFin(o, u, v, m, a, c, arme, bout);
  };
  const brasFin = (o, u, v, m, a, c, arme, bout) => {
    const [so, cl] = c === BLEU ? [NUIT, '#7383CB'] : ['#272E5E', '#4F5DA6'], pli = (x, y) => M(lisse([os(os(u, a, x), a + 90, 4.6), os(os(u, a, x + 2), a + 90, 0), os(os(u, a, x - y), a + 90, -4.4)]));
    return (bout ? '' : volume(o, u, 6.4, so, cl)) + volume(u, m(.44), 6, so, cl) + trait(pli(1, 2) + pli(5, 1), so, 1.5) + trait(M([os(m(.68), a + 90, 6.6), os(m(.68), a - 90, 6.6)]), '#F0DDBD', 1.6) + points([-3.6, 3.6].map(y => os(m(.6), a + 90, y)), 1.1, '#8A6A3C')
      + (arme ? trait([0, 2.7, 5.4].map(x => M(lisse([os(os(v, a, x - 1.2), a + 90, 3.4), os(os(v, a, x), a + 90, 0), os(os(v, a, x - 1), a - 90, 3.6)]))).join(''), ombre, 1.2) : trait(M(lisse([os(os(v, a, 5), a + 90, 1.6), os(os(v, a, 2.5), a + 90, .4), os(os(v, a, 0), a + 90, 1)])), ombre, 1.3) + trait(M([os(os(v, a, 6.500), a - 90, 1.4), os(os(v, a, 3), a - 90, 1.6)]), ombre, 1.2));
  };
  const tour = (x, y) => T => { const a = T.inc * R; return [T.n[0] + x * Math.cos(a) - y * Math.sin(a), T.n[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  const meche = (x, y, d, l, w, v = 2) => { const c = lisse(chaine(H, tour(x, y), d, l, t, f && look > 1 ? .4 : 1.1, v)); return pointes(c, w) + forme(ruban(c, w), poil, 4.6) + mecheFine(c, w); };
  // Des pointes qui s'échappent de la mèche, pour des cheveux moins lisses
  const pointes = (c, w) => { const n = c.length - 1, W = Math.max(...w); return [[-1, .45, 13], [1, .6, 12], [-1, .72, 10]].map(([k, d, l]) => { const j = Math.round(n * d), a = vise(c[j - 1], c[j + 1]), o = os(c[j], a + 90, k * W * .45), z = [o, os(o, a + k * 24, l * .55), os(os(o, a + k * 24, l * .55), a + k * 4, l * .55)]; return forme(ruban(lisse(z), [4.5, 3.4, .8]), poil, 4.4); }).join(''); };
  const mecheFine = (c, w) => { const n = c.length, W = Math.max(...w), v = k => x => k * W * Math.sin(Math.PI * Math.min(1, .15 + x * .8)); return trait(M(decale(c, v(-.62)).slice(1, n - 2)), poil2, W * .5, 'opacity=".75"') + trait(M(decale(c, v(-.15)).slice(1, n - 2)) + M(decale(c, v(.62)).slice(2, n - 4)), poil2, 1.2) + trait(M(decale(c, v(.35)).slice(2, n - 3)), reflet, 2.4) + trait(M(decale(c, v(.1)).slice(4, n - 4)), reflet, 1.1, 'opacity=".8"'); };
  const natte = (x, y, d) => { const c = lisse(chaine(H, tour(x, y), d, 8.5, t, f ? .4 : 1.1), 1), k = c.length - 1; c.push(os(c[k], Math.atan2(c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]) / R, 6), os(c[k], Math.atan2(c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]) / R, 11)); return forme(ruban(c.slice(k), [3, 5.5, 2]), poil, 4.4) + lisse(c.slice(0, k + 1), 2).slice(0, -1).map((q, i, z) => { const b = z[i + 1] || c[k], a = vise(q, b) + (i % 2 ? 42 : -42), o = os(q, a - (i % 2 ? 42 : -42) + (i % 2 ? -90 : 90), 1.8), z2 = os(o, a, 3.6); return forme(capsule(o, os(o, a, 3.4), 3.7, 3.2), i % 2 ? poil : reflet, 3.8) + trait(M([os(o, a + 90, 1.4), os(z2, a + 90, 1.2)]), i % 2 ? reflet : '#FFF0B8', 1.2) + trait(M([os(o, a - 90, 1.6), os(z2, a - 90, 1.4)]), poil2, 1.1); }).join('') + `<circle cx="${n1(c[k][0])}" cy="${n1(c[k][1])}" r="3.400" fill="${tissu}" stroke="${ENCRE}" stroke-width="2"/>`; };
  const houppe = (x, y, r, i) => { const a = tour(x, y), p = S.local(S.monde(a(S))), q = S.local(H[i].monde(a(H[i]))), k = [0, 1].map(j => p[j] + borne((q[j] - p[j]) * .28, -7, 7)); return `<g transform="translate(${n1(k[0])} ${n1(k[1])}) scale(${r})"><path d="${NUAGE}" fill="${poil}" stroke="${ENCRE}" stroke-width="${(2.8 / r).toFixed(3)}"/><path d="M-.6-.1Q-.5-.6 0-.7M-.1.1Q.1-.3 .5-.3M-.4.5Q-.1.3 .1.5" stroke="${reflet}" stroke-width="${(1.8 / r).toFixed(3)}"/><path d="M-.75.3A.24.24 0 1 1-.45.55M.15.65A.22.22 0 1 1 .55.45M.45.05A.22.22 0 1 1 .8-.15M-.25-.2A.2.2 0 1 1 .02 0M.1-.75A.2.2 0 1 1 .45-.6" stroke="${poil2}" stroke-width="${(1.7 / r).toFixed(3)}"/><path d="M-.7-.35A.2.2 0 0 1-.4-.55M.3-.35A.2.2 0 0 1 .6-.4M-.3.3A.2.2 0 0 1 0 .2" stroke="${reflet}" stroke-width="${(1.5 / r).toFixed(3)}"/></g>`; };
  const elastique = (x, y) => { const p = tour(x, y)(S); return `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="4" fill="${tissu}" stroke="${ENCRE}" stroke-width="2.200"/>`; };
  const derriere = [
    () => f ? meche(14, -16, [115, 50, 12, -4, -10], 8, [5, 9, 9.5, 7, 2]) + elastique(13, -17) : meche(-15, -13, [-105, -58, -22, 0, 14], 8.5, [5, 9.5, 10.5, 8, 2]) + elastique(-15, -13),
    () => f ? houppe(-19, -17, 12.5, 2) + houppe(19, -17, 12.5, 3) + elastique(-14, -14) + elastique(14, -14) : houppe(9, -23, 10.5, 2) + houppe(-18, -16, 13, 3) + elastique(6, -18) + elastique(-13, -13),
    () => f ? '' : natte(4, 15, [10, 0, -4, -4]),
    () => f ? meche(-13, -2, [-16, -6, 0, 4, 6], 10, [9, 10, 10, 8, 2]) + meche(13, -2, [16, 6, 0, -4, -6], 10, [9, 10, 10, 8, 2]) : meche(-8, -3, [-38, -16, -4, 4, 8], 11, [12, 13, 13, 10, 3])
  ][look]();
  const dessus = look !== 2 ? '' : f ? natte(-15, 13, [-14, -4, 2, 4]) + natte(15, 13, [14, 4, -2, -4]) : natte(-11, 13, [-16, -6, 2, 4]);
  const cou = T => os(T.e, 180 - T.P.l * .85, 3), bouts = [[-98, -78, -84, -66], [-62, -50, -62, -44]].map((d, i) => {
    const c = lisse(chaine(H, T => { const q = cou(T); return [q[0] - 5, q[1] + i * 2]; }, g.pend ? d.map(a => a * .25) : tombe(P, d), 12 - i * 2, t, 1.1, 9)), n = c.length - 1, a = Math.atan2(c[n][0] - c[n - 2][0], c[n][1] - c[n - 2][1]) / R;
    const frange = l => [-5, -1.7, 1.7, 5].map(v => { const p = os(c[n], a + 90, v); return M([p, os(p, a, l)]); }).join('');
    const rayures = [4, 6.5].map(k => { const j = Math.round(n - k * .55), b = vise(c[j - 1], c[j]); return M([os(c[j], b + 90, 5.4), os(c[j], b - 90, 5.4)]); }).join('');
    return trait(frange(5.5), ENCRE, 4.6) + trait(frange(5), tissu2, 2.4) + forme(ruban(c, [4, 5.5, 6.5, 7], 0), i ? tissu2 : tissu, 4.8) + trait(M(decale(c, -3.4).slice(1, -1)), i ? '#2B2140' : tissu2, 3.4, `opacity="${i ? .25 : .7}"`)
      + trait(M(decale(c, 3.6).slice(3, -1)) + rayures, i ? tissu : tissu1, 1.6) + (i ? '' : trait(M(decale(c, .4).slice(2, -2)), tissu2, 1.1));
  }).reverse().join('');
  const cc = cou(S), lc = f ? 10 : 7, col = forme(capsule(os(cc, 90 - P.l * .9, lc), os(cc, -90 - P.l * .9, lc), 5.6), tissu) + trait(M(lisse([os(cc, 90 - P.l, lc), os(cc, -P.l, 3), os(cc, -90 - P.l, lc)])), tissu2, 1.8) + trait(M(lisse([os(cc, 96 - P.l, lc + 3), os(cc, -P.l, 5.4), os(cc, -96 - P.l, lc + 3)].map(q => os(q, 0, .4)))), tissu2, 2) + trait(M(lisse([os(cc, 110 - P.l, lc), os(cc, 180 - P.l, .6), os(cc, -110 - P.l, lc)])), tissu1, 1.8);
  const busteFin = () => {
    if (dosVu) return '';
    const b = -larg[0], cx = (f ? 0 : 6.6), col = v => f ? v : v * .8 + 3, bord = [au(6, col(-6)), au(5, col(-7.5)), au(4, col(-2.5)), au(6, col(-1))], bord2 = [au(6, col(6)), au(5, col(7.5)), au(4, col(4)), au(6, col(2))];
    const sac = look % 3 || g.nu ? '' : (() => { const z = au(0, -larg[0] + 1), r = borne((H[2].ox - S.ox) * .9, -22, 22) - P.l * .3; return `<g transform="translate(${n1(z[0])} ${n1(z[1] + 1)}) rotate(${n1(r)})"><rect x="-8" y="0" width="16" height="13" rx="3" fill="${CUIR}" stroke="${ENCRE}" stroke-width="2.200"/><path d="M-8 3V2.500Q-8 0-5 0H5Q8 0 8 2.500V6Q0 10-8 6Z" fill="#9A5F35" stroke="${ENCRE}" stroke-width="1.500"/><path d="M-6 2H6" stroke="#C98B55" stroke-width="1.300"/><rect x="-1.700" y="5.500" width="3.400" height="4" rx=".8" fill="${OR}" stroke="${ENCRE}" stroke-width=".9"/></g>`; })();
    return trait(M([2, 3, 4, 5].map(i => au(i, b + 3))), NUIT, 4.6) + trait(M([au(2, b + 7.5), au(3, b + 9), au(4, b + 7)]), NUIT, 1.4) + (f ? '' : trait(M([au(5, -1), au(4, .6), au(3, .4)]), '#7383CB', 1.8))
      + points([2, 3, 4].map(i => au(i, cx + (f ? 0 : .6))), 1, '#B99B6B') + trait(M([au(2, cx - 2.5), au(3, cx - 1.6)]), '#CDB48C', 1.2)
      + plein(Z(bord) + Z(bord2), '#5B69B2', `stroke="${OR}" stroke-width="1.3"`) + trait(M([au(5, f ? -10 : -7), au(1, f ? 10.5 : 8.5)].map(q => os(q, 180, .9))) + M([au(1, -larg[0] + 2), au(1, larg[0] - 2)].map(q => os(q, 180, 1.6))), '#A9683C', 1.1) + sac;
  };
  const ch = f ? [-5.5, 5.5] : [3, 10], buste = forme(ruban(dos.slice(1), larg, 2), BLEU) + (dosVu ? trait(M(dos.slice(1, 6)), NUIT, 2.4) : plein(Z([au(1, ch[0]), au(2, ch[0]), au(4, ch[0] + (f ? -1 : 1)), au(6, ch[0] + 1), au(6, ch[1] - (f ? 1 : 2)), au(4, ch[1] + (f ? 1 : .5)), au(2, ch[1]), au(1, ch[1])]), '#F3E2C4') + trait(M([au(1, ch[0]), au(2, ch[0]), au(4, ch[0] + (f ? -1 : 1)), au(6, ch[0] + 1)]), OR, 2.2) + (f ? trait(M([au(1, ch[1]), au(2, ch[1]), au(4, ch[1] + 1), au(6, ch[1] - 1)]), OR, 2.2) : ''))
    + trait(M([au(5, f ? -11 : -8), au(1, f ? 11 : 9)]), CUIR, 3.6) + trait(M([au(1, -larg[0] + .5), au(1, larg[0] - .5)]), ENCRE, 9) + trait(M([au(1, -larg[0] + 1), au(1, larg[0] - 1)]), CUIR, 5.6) + (dosVu ? '' : (([x, y]) => `<rect x="${n1(x - 3.6)}" y="${n1(y - 3.6)}" width="7.200" height="7.200" rx="1.500" fill="${CUIR2}" stroke="${OR}" stroke-width="2.400"/>`)(au(1, f ? 0 : 5.5))) + busteFin();
  let lame = '';
  if (g.e) {
    const m = S.A[2], a = lameA(P), q = (u, v) => os(os(m, a, u), a + 90, v), z = q(34, 0);
    lame = g.e === 2 ? trait(M([q(-18, 0), z]), ENCRE, 7) + trait(M([q(-18, 0), z]), '#8A5A32', 4) + forme(Z(lisse([z, [z[0] + 14, z[1] + 3 + 2 * Math.sin(t * 7)], [z[0] + 28, z[1] + 3 + 3 * Math.sin(t * 7 - 1)], [z[0] + 28, z[1] + 19 + 3 * Math.sin(t * 7 - 1)], [z[0] + 14, z[1] + 18 + 2 * Math.sin(t * 7)], [z[0], z[1] + 17]])), '#E9A84E')
      : forme(Z([q(6, -2.6), q(44, -1.6), q(51, 0), q(44, 1.6), q(6, 2.6)]), '#DCE5EC', 4) + trait(M([q(9, 1.2), q(44, .8)]), '#9FB3C4', 1.4) + trait(M([q(8, -.8), q(46, -.4)]), '#fff', 1.3) + forme(capsule(q(-6, 0), q(-4, 0), 2.8), OR, 3.6) + forme(Z(lisse([q(3, -8), q(7, -8.5), q(9.5, 0), q(7, 8.5), q(3, 8), q(4.5, 0), q(3, -8)])), OR, 4) + trait(M(lisse([q(5, -6.4), q(7.6, -5), q(8.3, -1)])), '#FFE9A8', 1.5) + trait(M(lisse([q(8, 2), q(7.2, 5), q(5, 6.6)])), '#9A6B2C', 1.5) + rond(q(-6.4, .8), 1, '#FFE9A8');
  }
  const mood = humeur(g, P), vx = borne((S.ox + S.n[0] * s - H[3].ox - H[3].n[0] * s) / 9, -1, 1), regard = mood === 'blasee' ? [Math.sin(t * .9) > 0 ? -.9 : 1, -.2] : [f ? vx : .7, P.h > 1 ? -1 : 0];
  const tete = `<g transform="translate(${n1(S.n[0])} ${n1(S.n[1])}) rotate(${n1(S.inc)})">${dosVu ? forme('M-19-3C-19 12-10 20 0 20C10 20 19 12 19-3C19-17 11-23 0-23C-11-23-19-17-19-3Z', poil, 5) + trait('M-9-15Q0-21 9-15', reflet, 2.4) : tetes(f, look, mood, mood === 'joie' || g.zen || cligne(t + DECAL), regard)}</g>`;
  const brasB = bras(S.B, f ? BLEU : NUIT, P.a[3]), brasA = bras(S.A, BLEU, P.a[1], g.e);
  const hauts = f ? (P.a[2] < -120 ? bras(S.B, BLEU, P.a[3], 0, 1) : '') + (P.a[0] > 120 ? lame + bras(S.A, BLEU, P.a[1], g.e, 1) : '') : ''; // bras levés : l'avant-bras passe devant la tête
  return `<g transform="translate(${n1(S.ox)} ${n1(S.oy)}) scale(${s.toFixed(2)} 1)">${bouts}${dosVu ? '' : derriere}${f ? '' : brasB}${fond}${jambe(S.D, S.pd, !f)}${pan(2, -1, !f)}${jambe(S.C, S.pc)}${pan(0, 1)}${f && !g.croise ? brasB + lame + brasA : ''}${buste}${tete}${col}${dosVu ? derriere : ''}${dessus}${f ? g.croise ? brasA + brasB : hauts : lame + brasA}${tire(g, S, t)}</g>`;
}

// Repères tirés des poses : marchent pour les 42 gestes sans rien écrire
function reperes(g, t) {
  const l = g.p, n = l.length, u = t / g.t % n, i = Math.floor(u), v = u - i;
  const tient = []; l.forEach((p, j) => j && JSON.stringify(p) === JSON.stringify(l[j - 1]) ? tient[tient.length - 1][1]++ : tient.push([j, 1]));
  const L = Math.min(150, n * 26), k = L / n, x0 = 116 - L / 2;
  const temps = tient.map(([j, m]) => { const x = x0 + j * k + 2, w = m * k - 4, on = u + .3 >= j && u + .3 < j + m || (j === 0 && u > n - .3); return `<rect x="${n1(x)}" y="194" width="${n1(w)}" height="8" rx="4" fill="${on ? '#FFC94A' : '#FFF8E6'}" stroke="${ENCRE}" stroke-width="2"/>`; }).join('') + `<circle cx="${n1(x0 + (u + .3) % n * k)}" cy="198" r="5" fill="#C9503F" stroke="${ENCRE}" stroke-width="2"/>`;
  const f = (x, y, r, o) => o <= 0 ? '' : `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${r})" opacity="${Math.min(1, o).toFixed(2)}" d="M-15-5L1-5L1-13L17 0L1 13L1 5L-15 5Z" fill="#FFC94A" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round"/>`;
  if (g.temps) return temps;
  if (g.r) return temps + f(206 + 5 * Math.sin(t * 5), 62, 0, 1);
  // Le sens de chaque mouvement ; plusieurs petits pas du même côté comptent ensemble
  const pose = j => l[(j + n) % n], dx = j => pose(j).s ? 0 : pose(j + 1).x - pose(j).x;
  const trajet = j => { const s = Math.sign(dx(j)); let d = dx(j); for (const c of [1, -1]) for (let k = j + c; s && Math.abs(k - j) < n && Math.sign(dx((k + n) % n)) === s; k += c) d += dx((k + n) % n); return d; };
  const sens = j => { const p = pose(j), q = pose(j + 1); return p.s ? '' : q.h - p.h > 5 ? 'haut' : Math.abs(trajet(j)) >= 12 ? Math.sign(dx(j)) : g.v === 'f' && Math.abs(q.l - p.l) >= 10 ? q.l > p.l ? 'droite' : 'gauche' : ''; };
  const fleche = (s, o) => s === 'haut' ? f(210, 90 - 16 * o, -90, o * 1.4) : s === 'droite' ? f(196 + 8 * o, 24, 25, o * 1.4) : s === 'gauche' ? f(24 - 8 * o, 24, 155, o * 1.4) : s ? f(116 + s * 12 * o, -30, s > 0 ? 0 : 180, o * 1.4) : '';
  // La flèche apparaît un peu avant le mouvement
  const x = sens(i), y = sens((i + 1) % n);
  return temps + (x && x === y ? fleche(x, 1) : v > .6 && y ? fleche(y, (v - .6) / .4) : fleche(x, 1 - v * 1.6));
}

// Le geste k au temps t ; sans animation, une pose après l'autre. Sur la piste, la vraie heure est donnée à part : ni repères, ni traits de vitesse
return (k, t, vrai) => {
  const g = G[k], n = g.p.length;
  if (calme) t = Math.floor(t / g.t) * g.t;
  DECAL = calme || vrai === undefined ? 0 : vrai - t;
  const H = calme ? Array(6).fill(squelette(g, { ...g.p[Math.round(t / g.t) % n], dx: 0 })) : histoire(g, t), P = H[0].P;
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(12 0)"><ellipse cx="${n1(H[0].ox + (g.cx || 0))}" cy="186" rx="${n1((g.ombre || 46) - P.h * .5)}" ry="6" fill="${ENCRE}" opacity=".16"/>${calme ? '' : cailloux(g, P)}${g.tire ? '' : poussiere(H)}<g ${ecrase(H)}>${DECO[g.d] || ''}${figure(g, H, (S.av || 1) - 1, t)}</g>${vrai === undefined ? trainee(g, H) : ''}</g>${vrai !== undefined || g.tire && !g.temps ? '' : reperes(g, calme ? t + g.t * .001 : t)}</g>`;
};
})();

/* Le même dessin dans un canvas, bien plus léger qu'un SVG à refaire 30 fois par seconde. Les formes de l'image d'avant resservent, et chaque style n'est lu qu'une fois */
const peintGeste = (() => {
  let avant = new Map();
  const STYLES = new Map(), n = v => +v || 0, TOUR = 2 * Math.PI, ovale = (x, y, r, s) => { const p = new Path2D(); p.ellipse(n(x), n(y), r, s, 0, 0, TOUR); p.closePath(); return p; };
  const TRACES = {
    circle: a => ovale(a.cx, a.cy, a.r, a.r), ellipse: a => ovale(a.cx, a.cy, a.rx, a.ry), path: a => new Path2D(a.d),
    rect({ x, y, width: l, height: h, rx: r }) { const a = `a${r} ${r} 0 0 1 `; return new Path2D(`M${n(x) + n(r)} ${y}h${l - 2 * r}${a}${r} ${r}v${h - 2 * r}${a}-${r} ${r}h${2 * r - l}${a}-${r}-${r}v${2 * r - h}${a}${r}-${r}Z`); }
  };
  const lit = b => {
    if (STYLES.has(b)) return STYLES.get(b);
    const a = {}, s = b.split('"');
    for (let i = 1; i < s.length; i += 2) a[s[i - 1].slice(s[i - 1].lastIndexOf(' ') + 1, -1)] = s[i];
    const e = { a, o: +(a.opacity || 1), fill: a.fill !== 'none' && a.fill, dessous: a['paint-order'], large: +(a['stroke-width'] || 1), bouge: [...(a.transform || '').matchAll(/(\w+)\(([^)]*)\)/g)].map(([, f, v]) => [f, ...v.split(' ').map(Number)]) };
    if (STYLES.size > 600) STYLES.clear();
    STYLES.set(b, e);
    return e;
  };
  // Une balise : son style, et sa forme sauf si c'est un groupe
  const balise = b => {
    const i = b.startsWith('path d="') ? b.indexOf('"', 8) : 0, s = lit(i ? b.slice(i + 1) : b);
    return [s, i ? new Path2D(b.slice(8, i)) : TRACES[b.slice(0, b.indexOf(' '))]?.(s.a)];
  };
  const place = (g, l) => { for (const [f, x, y = f === 'scale' ? x : 0] of l) f === 'rotate' ? g.rotate(x * Math.PI / 180) : g[f](x, y); };
  return (g, dessin) => {
    const vus = new Map(), pile = [];
    let h = { o: 1 };
    g.lineCap = g.lineJoin = 'round';
    for (const b of dessin.split('<')) {
      if (!b.trim()) continue;
      if (b[0] === '/') { // un groupe coloré se peint d'un bloc : ses ronds ne se voient pas l'un à travers l'autre
        if (h.bloc) { g.globalAlpha = h.o; g.fillStyle = h.fill; g.fill(h.bloc); }
        h = pile.pop(); g.restore(); continue;
      }
      const e = avant.get(b) || balise(b), [s, forme] = e, o = h.o * s.o;
      vus.set(b, e);
      if (!forme) { pile.push(h); g.save(); place(g, s.bouge); h = { o, fill: s.fill, bloc: s.fill && new Path2D() }; continue; }
      if (h.bloc) { h.bloc.addPath(forme); continue; }
      if (s.bouge.length) { g.save(); place(g, s.bouge); }
      g.globalAlpha = o;
      const remplit = () => { if (s.fill) { g.fillStyle = s.fill; g.fill(forme); } };
      if (!s.dessous) remplit();
      if (s.a.stroke) { g.strokeStyle = s.a.stroke; g.lineWidth = s.large; g.stroke(forme); }
      if (s.dessous) remplit();
      if (s.bouge.length) g.restore();
    }
    avant = vus;
  };
})();
