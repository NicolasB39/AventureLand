/* ---------- Les trouvailles : le compagnon rapporte des objets, une par jour au plus ---------- */
// [nom, histoire, dessin sur 60 x 60]
const TROUVES = {
  chaussette: ['Chaussette de pirate', 'Une seule. Le pirate avait une jambe de bois.', '<path d="M22 6H40V32Q40 38 34 42L22 51Q12 56 9 48 8 42 15 38L22 33Z" fill="#E8DCC4"/><path d="M22 14H40M22 22H40" stroke="#C9503F" stroke-width="5"/><path d="M11 42L19 51" stroke="#C9503F" stroke-width="4"/>'],
  caillou: ['Caillou très rare', 'Il y en a des milliers. Mais celui-là m’a regardé.', '<path d="M9 42Q6 26 20 18 36 9 48 22 56 34 50 44 30 52 9 42Z" fill="#B9B3AC"/><circle cx="24" cy="32" r="2.500" fill="#3B2436"/><circle cx="38" cy="32" r="2.500" fill="#3B2436"/><path d="M27 39Q31 42 35 39" fill="none"/>'],
  moustache: ['Moustache de rechange', 'Elle est à Pincette. Il dit que non. Il est tout rouge. Enfin, plus que d’habitude.', '<path d="M30 26Q22 16 14 24 8 32 3 28 6 44 20 41 27 39 30 32 33 39 40 41 54 44 57 28 52 32 46 24 38 16 30 26Z" fill="#7A4428"/>'],
  cle: ['Clé sans serrure', 'Elle ouvre sûrement quelque chose. Peut-être une autre clé.', '<path d="M27 32L50 54M43 47L49 41M36 40L41 35" stroke="#3B2436" stroke-width="9"/><path d="M27 32L50 54M43 47L49 41M36 40L41 35" stroke="#F2BF3F" stroke-width="4.500"/><circle cx="20" cy="22" r="13" fill="#F2BF3F"/><circle cx="18" cy="20" r="5" fill="#FFF3D2"/>'],
  boussole: ['Boussole têtue', 'Elle indique le nord. Le sien.', '<circle cx="30" cy="32" r="23" fill="#D9A02E"/><circle cx="30" cy="32" r="16" fill="#FFF8E6"/><path d="M30 32L40 21 34 36Z" fill="#C9503F"/><path d="M30 32L20 43 26 28Z" fill="#5B7DA8"/><path d="M26 8Q30 2 34 8" fill="none"/>'],
  bouton: ['Bouton de manteau', 'Quelqu’un, quelque part, a froid.', '<circle cx="30" cy="30" r="22" fill="#6274B5"/><circle cx="30" cy="30" r="15" fill="#7F90CC"/><circle cx="25" cy="25" r="2.500" fill="#3B2436"/><circle cx="35" cy="25" r="2.500" fill="#3B2436"/><circle cx="25" cy="35" r="2.500" fill="#3B2436"/><circle cx="35" cy="35" r="2.500" fill="#3B2436"/>'],
  cuillere: ['Cuillère tordue', 'Elle a voulu ouvrir un coffre. Le coffre a gagné.', '<path d="M26 26Q34 34 28 42T40 55" fill="none" stroke="#3B2436" stroke-width="9"/><path d="M26 26Q34 34 28 42T40 55" fill="none" stroke="#D9E0E8" stroke-width="4"/><ellipse cx="20" cy="17" rx="10" ry="13" transform="rotate(-32 20 17)" fill="#D9E0E8"/>'],
  plume: ['Plume d’oiseau poli', 'Il l’a perdue en s’inclinant.', '<path d="M12 52Q14 22 48 6 52 34 24 44Z" fill="#C9A8FF"/><path d="M8 56Q20 34 40 16M22 36L20 27M30 27L29 18M24 37L34 36" fill="none"/>'],
  postale: ['Carte postale', '« Bien arrivée. Il pleut. » C’est signé : la pluie.', '<path d="M5 14L53 9 56 44 8 50Z" fill="#FFF3D2"/><path d="M41 15L50 14 51 25 42 26Z" fill="#D9604A"/><path d="M12 24L33 22M13 31L34 29M14 38L30 36" fill="none" stroke="#8A5A32" stroke-width="2"/>'],
  de: ['Dé à sept faces', 'Ne compte pas. Crois-moi.', '<path d="M8 20L30 8 52 20V42L30 54 8 42Z" fill="#FFF8E6"/><path d="M8 20L30 31 52 20M30 31V54" fill="none"/><circle cx="30" cy="19" r="3" fill="#C9503F"/><circle cx="16" cy="32" r="2.800" fill="#3B2436"/><circle cx="23" cy="43" r="2.800" fill="#3B2436"/><circle cx="37" cy="44" r="2.800" fill="#3B2436"/><circle cx="41" cy="36" r="2.800" fill="#3B2436"/><circle cx="46" cy="28" r="2.800" fill="#3B2436"/>'],
  billet: ['Billet de bateau', 'Aller simple. Pour ici. On est donc déjà arrivés.', '<path d="M6 19H54V27Q48 30 54 34V43H6V34Q12 30 6 27Z" fill="#F2BF3F"/><path d="M40 21V41" stroke-dasharray="3 5" fill="none"/><path d="M15 34H31L28 38H18ZM23 33V24L29 31" fill="#FFF8E6" stroke-width="2"/>'],
  coquillage: ['Coquillage bavard', 'On y entend la mer. Et quelqu’un qui se plaint.', '<path d="M30 52L9 32Q5 12 30 8 55 12 51 32Z" fill="#F7B7A3"/><path d="M30 50L17 16M30 50L30.500 10M30 50L43 16" fill="none" stroke-width="2.500"/><path d="M22 50H38L35 56H25Z" fill="#E88F7B"/>'],
  lunettes: ['Lunettes sans verres', 'On voit aussi bien. C’est troublant.', '<circle cx="17" cy="32" r="11" fill="none" stroke-width="5"/><circle cx="43" cy="32" r="11" fill="none" stroke-width="5"/><path d="M27 29Q30 25 33 29M7 26L4 18M53 26L56 18" fill="none" stroke-width="4"/>'],
  tasse: ['Tasse ébréchée', 'Elle a vécu. Elle préfère ne pas en parler.', '<path d="M42 24Q56 22 53 34 50 42 39 41" fill="none" stroke="#3B2436" stroke-width="7"/><path d="M42 24Q56 22 53 34 50 42 39 41" fill="none" stroke="#8FD0C8" stroke-width="2.500"/><path d="M9 16L20 17 24 23 29 17 43 16Q44 42 34 50H18Q8 42 9 16Z" fill="#8FD0C8"/><path d="M14 30Q26 36 41 29" fill="none" stroke="#FFF8E6"/>'],
  sablier: ['Sablier couché', 'Il fait la sieste. Le temps aussi, du coup.', '<path d="M8 14V46M52 14V46" stroke-width="7"/><path d="M11 17Q28 18 30 29 32 18 49 17V43Q32 42 30 31 28 42 11 43Z" fill="#DDF3F2"/><path d="M12 32Q22 33 28 31 24 40 12 42Z" fill="#F2BF3F" stroke="none"/><path d="M36 38Q42 36 48 38V42Q41 42 36 38Z" fill="#F2BF3F" stroke="none"/>'],
  miette: ['Miette de tarte', 'Une tarte pour huit. Il en manque sept parts et demie.', '<path d="M7 38L44 18Q55 27 53 40Z" fill="#F2A33A"/><path d="M7 38L53 40 52 49 9 46Z" fill="#D8A66A"/><circle cx="36" cy="30" r="4" fill="#C9503F"/><circle cx="46" cy="33" r="3.500" fill="#C9503F"/><circle cx="25" cy="35" r="3" fill="#C9503F"/>'],
  cloche: ['Clochette muette', 'Elle a déjà tout dit.', '<path d="M30 8Q46 10 46 30 46 40 53 45H7Q14 40 14 30 14 10 30 8Z" fill="#F2BF3F"/><path d="M24 7Q30 1 36 7" fill="none"/><path d="M19 27Q20 17 27 14" fill="none" stroke="#FFF8E6"/>'],
  medaille: ['Médaille du presque', 'Remise à ceux qui ont failli réussir. C’est déjà énorme.', '<path d="M16 5L30 28 44 5 34 4 30 12 26 4Z" fill="#6274B5"/><circle cx="30" cy="39" r="16" fill="#D9E0E8"/><path d="M30 29L33 36 40 37 35 42 36 49 30 45 24 49 25 42 20 37 27 36Z" fill="#F2BF3F" stroke-width="2"/>'],
  etoile: ['Étoile tombée', 'De mer, ou du ciel ? Elle refuse de répondre.', '<path d="M30 5L37 22 55 24 41 36 46 54 30 44 14 54 19 36 5 24 23 22Z" fill="#F7946B"/><circle cx="25" cy="30" r="2.200" fill="#3B2436"/><circle cx="35" cy="30" r="2.200" fill="#3B2436"/><path d="M26 38Q30 35 34 38" fill="none"/>'],
  ficelle: ['Bout de ficelle', 'Trop court pour servir. Trop long pour être jeté.', '<path d="M8 44Q14 20 28 28T30 46 16 40 34 18 52 30 46 50" fill="none" stroke="#3B2436" stroke-width="8"/><path d="M8 44Q14 20 28 28T30 46 16 40 34 18 52 30 46 50" fill="none" stroke="#E0B27C" stroke-width="3.500"/>']
};
const dessinObjet = (k, w) => `<svg viewBox="0 0 60 60" width="${w}" height="${w}" stroke="#3B2436" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${TROUVES[k][2]}</svg>`;
// La première arrive vite, les autres une fois sur deux
function trouve() {
  const reste = Object.keys(TROUVES).filter(k => !S.trouv.some(e => e.k === k));
  if (!S.ami || !reste.length || S.trouv.at(-1)?.j === jour() || S.trouv.length && Math.random() < .5) return [];
  const k = hasard(reste);
  S.trouv.push({ j: jour(), k });
  return [{ obj: k }];
}
function trouvaille(k) {
  const h = hote();
  criAmi(h);
  rayons('#3E6B4F', '#54875F', titre(`${h.nom} a trouvé quelque chose !`, 'Personne n’avait rien demandé. C’est encore mieux.'),
    `<div class="row pop" style="gap:30px"><div>${dessinHote(h, 300)}</div><div class="carte col" style="width:440px;padding:24px 30px 28px;gap:12px;align-items:center;color:var(--k)">${dessinObjet(k, 170)}<h2 style="font-size:28px">${TROUVES[k][0]}</h2><p style="font-size:20px">${TROUVES[k][1]}</p></div></div>`,
    `<button class="btn" onclick="surprise()">${EV.length ? 'Et ce n’est pas tout !' : 'Sur l’étagère !'}</button>`);
  lance(590, 420, 16, 'etoile');
}
function etagere() {
  const { nom } = hote(), l = Object.keys(TROUVES), eus = l.filter(k => S.trouv.some(e => e.k === k)), mots = S.mots.filter(m => m.lu).reverse();
  montrer(`<div class="col" style="height:100%;background:linear-gradient(#24182ECC,#24182E99),url(${src('bg_cabine')}) center/cover;padding:24px 34px 26px;gap:16px"><div class="row" style="gap:18px;color:#FFF6DE">${retour('cabine()')}<h1 style="font-size:36px;flex:1">L’étagère de ${nom}</h1><b style="font-size:20px">${eus.length} sur ${l.length}</b>${mots.length ? `<button class="btn sec" style="height:58px;font-size:19px" onclick="mesMots()">Mes mots (${mots.length})</button>` : ''}</div>
  <div class="planches">${l.map(k => eus.includes(k) ? `<button onclick="raconte('${k}')" aria-label="${TROUVES[k][0]}">${dessinObjet(k, 92)}</button>` : '<span aria-hidden="true"></span>').join('')}</div>
  <div class="carte" id="conte" role="status">${eus.length ? 'Touche un objet, il a une histoire.' : `Rien pour l’instant. ${nom} ouvre l’œil quand vous bougez ensemble.`}</div></div>`);
}
function raconte(k) {
  const e = S.trouv.find(e => e.k === k), d = date(e.j);
  bip([523, 659]);
  $('#conte').innerHTML = `<p><b class="f">${TROUVES[k][0]}</b> ${TROUVES[k][1]} <small>Trouvé le ${d.getDate()}/${d.getMonth() + 1}.</small></p>`;
}
function mesMots() {
  montrer(`<div class="col" style="height:100%;background:var(--fond);padding:24px 34px 0;gap:18px"><div class="row" style="gap:18px;color:#FFF6DE">${retour('etagere()')}<h1 style="font-size:36px">Mes mots</h1></div><div class="mots">${S.mots.filter(m => m.lu).reverse().map(m => papierMot(m, 480)).join('')}</div></div>`);
}

/* ---------- La BD animée ---------- */
// Ce qui bouge dans chaque décor : [forme, combien, couleurs, vitesse x, vitesse y, taille]
const AIR_BD = {
  nuit: ['luciole', 12, ['#E9FF8A', '#FFF3B0'], 5, -4, 2.6], volcan: ['luciole', 16, ['#FFC04A', '#FF7B3B'], 8, -34, 2.4], foret: ['feuille', 7, ['#9CC46A', '#E9C45A'], -16, 22, 5], orage: ['pluie', 46, ['#DCEBFF'], -70, 620, 1.6],
  roche: ['luciole', 10, ['#FFFFFF', '#E4D6C4'], 26, -3, 2], plage: ['reflet', 9, ['#FFFFFF'], 0, 0, 7], mer: ['reflet', 11, ['#FFFFFF'], 0, 0, 7], large: ['reflet', 11, ['#FFFFFF'], 0, 0, 7], lagon: ['luciole', 10, ['#FFFFFF', '#BFF1F4'], 3, -22, 3],
  tourbillon: ['feuille', 10, ['#C9A8FF', '#F2A33A'], 90, 10, 5], fleuret: ['feuille', 8, ['#D9662E', '#F2A33A'], -20, 30, 5], fort: ['luciole', 12, ['#FFE9B0'], 4, -5, 1.8], grotte: ['luciole', 9, ['#BFE9FF'], 2, 26, 2.2], cabine: ['luciole', 11, ['#FFE9B0'], 4, -4, 1.8]
};
function animeBD() {
  const bd = $('.bd');
  if (!bd || calme) return;
  const cases = [...bd.querySelectorAll('.case')];
  cases.forEach((c, i) => {
    c.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 130, fill: 'backwards', easing: 'ease-out' });
    const b = c.querySelector('.bruit'), d = 300 + i * 130;
    if (b) { b.animate([{ scale: 2.4, opacity: 0 }, { scale: .9, opacity: 1, offset: .6 }, { scale: 1 }], { duration: 300, delay: d, fill: 'backwards' }); c.animate([{ translate: '0 0' }, { translate: '7px -5px' }, { translate: '-6px 4px' }, { translate: '3px 2px' }, { translate: '0 0' }], { duration: 300, delay: d + 170 }); }
    c.querySelectorAll('.cri').forEach(e => e.animate([{ rotate: '0deg' }, { rotate: '1.6deg' }, { rotate: '-1.6deg' }, { rotate: '1deg' }, { rotate: '0deg' }], { duration: 340, delay: d }));
    c.querySelectorAll('.p').forEach((e, k) => e.style.setProperty('--dl', `-${(i * 1.3 + k * 1.9) % 4}s`));
  });
  const l = cases.map((c, i) => {
    const a = AIR_BD[c.dataset.bg];
    if (!a || c.matches('.gel')) return;
    const t = document.createElement('canvas'), W = c.clientWidth, H = c.clientHeight;
    t.className = 'air'; t.width = W; t.height = H; c.querySelector('.bs').before(t);
    return { g: t.getContext('2d'), a, W, H, i, eclair: 2 + Math.random() * 4 };
  }).filter(Boolean);
  if (!l.length) return;
  const al = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
  let vu = 0;
  requestAnimationFrame(function f(ms) {
    if (!bd.isConnected) return;
    requestAnimationFrame(f);
    if (ms - vu < 32) return;
    vu = ms;
    const t = ms / 1000;
    for (const { g, a: [forme, n, coul, vx, vy, s], W, H, i } of l) {
      g.clearRect(0, 0, W, H);
      const nb = Math.ceil(n * Math.min(1.5, W * H / 220000));
      for (let k = 0; k < nb; k++) {
        const v = .6 + .8 * al(k + 9), x = (((al(k + i * 31) * W + t * vx * v) % W) + W) % W, y = forme === 'reflet' ? H * (.62 + .3 * al(k + 60 + i)) : (((al(k + 40 + i * 17) * H + t * vy * v) % H) + H) % H;
        g.fillStyle = g.strokeStyle = coul[k % coul.length];
        if (forme === 'pluie') { g.globalAlpha = .42; g.lineWidth = s; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 26); g.stroke(); }
        else if (forme === 'reflet') { const u = Math.max(0, Math.sin(t * .9 + k * 2.3)) ** 5; g.globalAlpha = u * .8; g.fillRect(x - s * u, y - .7, 2 * s * u, 1.4); g.fillRect(x - .7, y - s * .6 * u, 1.4, s * 1.2 * u); }
        else if (forme === 'feuille') { g.save(); g.globalAlpha = .9; g.translate(x + 12 * Math.sin(t * 1.6 + k), y); g.rotate(t * 1.4 + k); g.beginPath(); g.ellipse(0, 0, s, s * .45, 0, 0, 7); g.fill(); g.restore(); }
        else { g.globalAlpha = .25 + .6 * Math.abs(Math.sin(t * (.6 + al(k)) + k)); g.beginPath(); g.arc(x + 9 * Math.sin(t * .8 + k), y, s * v, 0, 7); g.fill(); }
      }
      if (forme === 'pluie') { const c = (t + i * 2.3) % 7; if (c < .3) { g.globalAlpha = .3 * Math.abs(Math.cos(c * 20)) * (1 - c / .3); g.fillStyle = '#F4F0FF'; g.fillRect(0, 0, W, H); } }
    }
  });
}
