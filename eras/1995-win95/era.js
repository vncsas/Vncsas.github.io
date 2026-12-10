/**
 * 1995 · Área de trabalho cinza (experiência)
 * init: relógio da barra de tarefas
 * cena: cursor abre Iniciar > Instalar carreira; o assistente marca cada
 * experiência como etapa instalada e termina na tela de desligar.
 *
 * Obs.: as classes .bev, .sunk e .w95-t deste style.css também são usadas
 * pelo navegador de 1998.
 */
import { $, $$, rel, nowHM } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function init() {
  $('#clock').textContent = nowHM();
}

export function scene() {
  const stage = $('#s2');
  const cursor = $('#c2');
  const steps = $$('#w2 .step');
  const installItem = $('#miInstall');

  gsap.set('#w2', { autoAlpha: 0 });
  gsap.set(steps, { attr: { 'data-on': 0 } });
  gsap.set('#bar95', { width: '0%' });

  createScene('experiencia', '280%')
    .fromTo('.icon2', { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.1, duration: 0.1, ease: 'steps(1)' })
    .fromTo(cursor,
      { autoAlpha: 1, x: () => stage.clientWidth * 0.55, y: () => stage.clientHeight * 0.4 },
      { immediateRender: false, x: () => rel($('#startBtn'), stage).x, y: () => rel($('#startBtn'), stage).y, duration: 0.6 })
    .set('#startBtn', { attr: { 'data-on': 1 } })
    .to('#smenu', { autoAlpha: 1, duration: 0.15, ease: 'steps(3)' })
    .to(cursor, { x: () => rel(installItem, stage).x + 20, y: () => rel(installItem, stage).y, duration: 0.45 })
    .set(installItem, { attr: { 'data-on': 1 } })
    .to('#smenu', { autoAlpha: 0, duration: 0.05 }, '+=.15')
    .set('#startBtn', { attr: { 'data-on': 0 } }, '<')
    .set(installItem, { attr: { 'data-on': 0 } })
    .fromTo('#w2', { autoAlpha: 1, scale: 0.15 }, { immediateRender: false, scale: 1, duration: 0.35, ease: 'steps(7)' })
    .to('#task95', { opacity: 1, duration: 0.01 }, '<')
    .to(cursor, { x: () => stage.clientWidth * 0.9, y: () => stage.clientHeight * 0.75, duration: 0.4 }, '<')
    .set(steps[0], { attr: { 'data-on': 1 } }, '+=.1').to('#bar95', { width: '33%', ease: 'steps(8)', duration: 0.4 }, '<')
    .set(steps[1], { attr: { 'data-on': 1 } }).to('#bar95', { width: '66%', ease: 'steps(8)', duration: 0.4 }, '<')
    .set(steps[2], { attr: { 'data-on': 2 } }).to('#bar95', { width: '85%', ease: 'steps(5)', duration: 0.4 }, '<')
    .to({}, { duration: 0.8 })
    .to('#shut95', { autoAlpha: 1, duration: 0.3, ease: 'steps(3)' })
    .to({}, { duration: 0.3 });
}
