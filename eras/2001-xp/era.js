/**
 * 2001 · Janelas azuis (stack)
 * init: relógio da bandeja
 * cena: boot, balão de "novas habilidades", cópia de arquivos e o painel de habilidades.
 */
import { $, $$, rel, nowHM } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function init() {
  $('#clock2').textContent = nowHM();
}

export function scene() {
  const stage = $('#s3');
  const cursor = $('#c3');
  const files = $$('.fname span');

  gsap.set('#boot01', { autoAlpha: 1 });
  gsap.set('#w3', { autoAlpha: 0 });

  const tl = createScene('stack', '260%');
  tl.to({}, { duration: 0.4 })
    .to('#boot01', { autoAlpha: 0, duration: 0.3 })
    .fromTo('#xpclouds', { x: -80 }, { x: 40, duration: 1.2, ease: 'none' }, '<')
    .fromTo('#balloon', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' })
    .fromTo(cursor,
      { autoAlpha: 1, x: () => stage.clientWidth * 0.45, y: () => stage.clientHeight * 0.45 },
      { immediateRender: false, x: () => rel($('#balloon'), stage).x, y: () => rel($('#balloon'), stage).y, duration: 0.6 }, '<')
    .to('#balloon', { autoAlpha: 0, scale: 0.9, duration: 0.12 }, '+=.1')
    .fromTo('#copy', { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.2 })
    .to(cursor, { x: () => stage.clientWidth * 0.86, y: () => stage.clientHeight * 0.7, duration: 0.4 }, '<')
    .fromTo('#xpbar', { width: '0%' }, { width: '100%', ease: 'none', duration: 1.2 });

  // nomes de arquivo trocando enquanto a barra enche
  files.forEach((file, i) => {
    tl.set(file, { autoAlpha: 1 }, `<+=${i ? 0.24 : 0}`);
    if (i) tl.set(files[i - 1], { autoAlpha: 0 }, '<');
  });

  tl.to('#copy', { autoAlpha: 0, scale: 0.95, duration: 0.15 }, '+=.15')
    .fromTo('#w3', { autoAlpha: 0, scale: 0.85, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)' })
    .fromTo('#w3 .chips span', { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: 0.025, duration: 0.2, ease: 'back.out(3)' }, '-=.1')
    .to({}, { duration: 0.8 });
}
