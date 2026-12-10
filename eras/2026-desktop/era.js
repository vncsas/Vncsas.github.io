/**
 * 2026 · Área de trabalho atual (contato)
 * init: liga os apps (Finder, Notas, Fotos), widgets e a dock
 * cena: o papel de parede entra em foco, a busca digita "contato vinícius"
 * e abre o cartão de contato; dock, widgets e pastas aparecem.
 */
import { $ } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';
import { initFinder } from './apps/finder.js';
import { initNotes } from './apps/notes.js';
import { initPhotos } from './apps/photos.js';
import { initWidgets } from './apps/widgets.js';
import { initDock } from './apps/dock.js';

export function init() {
  initFinder();
  initNotes();
  initPhotos();
  initWidgets();
  initDock();
}

export function scene() {
  const typed = $('#typed');
  const results = $('#res');

  gsap.set('#mContato,#dock,#wdg,#dicons', { autoAlpha: 0 });
  gsap.set(typed, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set(results, { autoAlpha: 0, height: 0 });

  createScene('contato', '170%')
    .fromTo('.wall', { scale: 1.15, filter: 'blur(20px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out' })
    .fromTo('.mbar', { yPercent: -100 }, { yPercent: 0, duration: 0.3 }, '<.2')
    .fromTo('#spot', { autoAlpha: 0, scale: 0.94, y: -10 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.25, ease: 'back.out(1.6)' })
    .to(typed, { clipPath: 'inset(0 0% 0 0)', ease: 'steps(16)', duration: 0.5 })
    .to(results, { autoAlpha: 1, height: 'auto', duration: 0.25 })
    .to('#spot', { autoAlpha: 0, scale: 1.03, y: -20, duration: 0.2 }, '+=.2')
    .fromTo('#mContato', { autoAlpha: 0, scale: 0.9, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '<.05')
    .fromTo('#dock', { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.4)' }, '<.1')
    .fromTo('#wdg .wd', { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, stagger: 0.06, duration: 0.3, ease: 'back.out(1.6)' }, '<')
    .set('#wdg', { autoAlpha: 1 }, '<')
    .fromTo('#dicons .dic', { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, stagger: 0.05, duration: 0.25 }, '<')
    .set('#dicons', { autoAlpha: 1 }, '<')
    .to({}, { duration: 0.4 });
}
