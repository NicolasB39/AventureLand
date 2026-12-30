/* ---------- L'app : écran d'accueil et hors ligne ---------- */
let INVITE = null; // la proposition d'installation d'Android
const installee = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const PARTAGE = `<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" ${TRAIT} style="vertical-align:-4px"><path d="M12 15V3M8 6.500L12 3l4 3.500M8 10H5v11h14V10h-3"/></svg>`;
function invitation() {
  const corps = installee ? '' : INVITE ? '<p>Elle s’ouvrira en plein écran, avec sa propre icône.</p><button type="button" class="clair" onclick="installe()">Installer l’app</button>'
    : navigator.standalone === false ? `<p>Dans Safari, touche Partager ${PARTAGE}, puis « Sur l’écran d’accueil ». Si tu ne vois pas Partager, il est dans le menu « … ».</p><p class="gris">L’app a sa propre mémoire : la clé se tape dedans, une seule fois.</p>` : '';
  return corps && `<section class="row carte pose"><img src="icone-180.png" alt="" width="56" height="56"><div class="col plein" style="gap:8px"><b>À mettre sur ton écran d’accueil</b>${corps}</div></section>`;
}
const place = () => `<div id="pose">${invitation()}</div>`;
const replace = () => { if ($('#pose')) $('#pose').innerHTML = invitation(); };
async function installe() { const i = INVITE; INVITE = null; await i.prompt(); replace(); }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INVITE = e; replace(); });
addEventListener('appinstalled', () => { INVITE = null; replace(); });
addEventListener('load', () => navigator.serviceWorker?.register('sw.js').catch(() => {}));
