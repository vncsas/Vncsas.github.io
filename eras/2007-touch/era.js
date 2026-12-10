/**
 * 2007 · Tela touch (Treenity)
 * init: hora e data na tela de bloqueio
 * cena: o dedo desliza para desbloquear e toca no app da Treenity.
 */
import { $, rel, nowHM } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function init() {
  $('#ptime').textContent = nowHM();
  $('#scr .tm small').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function scene() {
  const screen = $('#scr');
  const tap = $('#tap');
  const treeIcon = () => $('#treeIcon i');

  gsap.set(['#homes', '#phoneApp'], { autoAlpha: 0 });

  createScene('startup', '240%')
    .fromTo('#phone', { y: 80, autoAlpha: 0, rotate: -6 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.4, ease: 'power3.out' })
    .fromTo('.web2 > *', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.3 }, '<.1')
    // deslizar para abrir
    .fromTo(tap,
      { autoAlpha: 1, x: () => rel($('#knob'), screen).x, y: () => rel($('#knob'), screen).y },
      { immediateRender: false, x: () => screen.clientWidth - 44, duration: 0.5 }, '+=.1')
    .fromTo('#knob', { x: 0 }, { x: () => screen.clientWidth - 20 - 64, duration: 0.5 }, '<')
    .to(tap, { autoAlpha: 0, duration: 0.05 })
    .to('#lock', { autoAlpha: 0, duration: 0.2 })
    .fromTo('#homes', { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, '<')
    // tocar no ícone
    .fromTo(tap,
      { autoAlpha: 1, x: () => screen.clientWidth * 0.5, y: () => screen.clientHeight * 0.85 },
      { immediateRender: false, x: () => rel(treeIcon(), screen).x, y: () => rel(treeIcon(), screen).y, duration: 0.4 })
    .to(tap, { scale: 0.75, duration: 0.06 })
    .to(tap, { scale: 1, autoAlpha: 0, duration: 0.06 })
    .fromTo('#phoneApp',
      { autoAlpha: 1, scale: 0.12, transformOrigin: () => { const p = rel(treeIcon(), screen); return `${p.x}px ${p.y}px`; } },
      { immediateRender: false, scale: 1, duration: 0.35, ease: 'power2.out' })
    .to({}, { duration: 0.8 });
}
