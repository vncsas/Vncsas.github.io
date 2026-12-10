/**
 * Ponto de entrada.
 * 1. carrega as épocas (HTML + CSS + JS)
 * 2. liga o núcleo: janelas, navegação
 * 3. inicia a parte interativa de cada época (init)
 * 4. monta as cenas de rolagem (scene), se o GSAP estiver disponível
 * 5. liga o HUD
 */
import { ERAS } from './eras.config.js';
import { $ } from './core/dom.js';
import { loadEras } from './core/loader.js';
import { initWindowManager, onAction, closeMenus } from './core/windows.js';
import { goTo, initAnchorLinks } from './core/navigation.js';
import { scenesEnabled } from './core/scene.js';
import { initHud, updateHud } from './core/hud.js';

async function boot() {
  const root = $('#eras-root');
  let eras;
  try {
    eras = await loadEras(ERAS, root);
  } catch (err) {
    console.error(err);
    root.innerHTML = '<p class="boot-msg">Não consegui carregar as épocas.<br>Se você abriu o arquivo direto, use um servidor local (veja o README).</p>';
    return;
  }

  initWindowManager();
  onAction('go', goTo);
  initAnchorLinks({ before: closeMenus });

  // Cada época roda isolada: se uma falhar, as outras continuam funcionando.
  const run = (era, step) => {
    try { era[step]?.(); } catch (err) { console.error(`[${step}] ${ERAS[eras.indexOf(era)].folder}:`, err); }
  };

  eras.forEach((era) => run(era, 'init'));

  if (scenesEnabled()) {
    document.documentElement.classList.add('gs');
    gsap.registerPlugin(ScrollTrigger);
    // a ordem importa: cada pin empurra as seções seguintes
    eras.forEach((era) => run(era, 'scene'));
    ScrollTrigger.addEventListener('refresh', updateHud);
    ScrollTrigger.refresh();
  }

  initHud();
}

boot();
