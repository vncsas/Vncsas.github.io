/**
 * 1984 · Interface gráfica de 1 bit (sobre mim)
 * cena: a tela liga, o cursor dá duplo clique em "Sobre mim"
 * e retângulos pontilhados crescem do ícone até a janela.
 */
import { $, $$, rel } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function scene() {
  const stage = $('#s1');
  const icon = $('#docIcon');
  const wrap = $('#w1wrap');
  const cursor = $('#c1');
  const zoomRects = $$('#w1wrap .zr');
  const isMobile = () => getComputedStyle(icon).display === 'none';
  const iconOffset = () => { const a = rel(icon, stage), b = rel(wrap, stage); return { x: a.x - b.x, y: a.y - b.y }; };

  gsap.set('#on1', { autoAlpha: 1 });
  gsap.set('#w1', { autoAlpha: 0 });
  gsap.set(icon, { attr: { 'data-on': 0 } });

  createScene('sobre', '180%')
    .to('#on1', { autoAlpha: 0, duration: 0.3, ease: 'steps(4)' })
    .fromTo('.menubar', { yPercent: -100 }, { yPercent: 0, duration: 0.3 })
    .fromTo('.icon1', { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.08, duration: 0.15, ease: 'steps(2)' }, '<')
    .fromTo(cursor,
      { autoAlpha: 1, x: () => stage.clientWidth * 0.4, y: () => stage.clientHeight * 0.7 },
      { immediateRender: false, x: () => (isMobile() ? stage.clientWidth * 0.5 : rel(icon, stage).x), y: () => (isMobile() ? stage.clientHeight * 0.4 : rel(icon, stage).y - 6), duration: 0.7 })
    // duplo clique: o ícone inverte duas vezes
    .set(icon, { attr: { 'data-on': 1 } })
    .set(icon, { attr: { 'data-on': 0 } }, '+=.06')
    .set(icon, { attr: { 'data-on': 1 } }, '+=.06')
    .fromTo(zoomRects,
      { autoAlpha: 1, scale: 0.06, x: () => (isMobile() ? 0 : iconOffset().x), y: () => (isMobile() ? 0 : iconOffset().y) },
      { immediateRender: false, scale: 1, x: 0, y: 0, stagger: 0.07, duration: 0.4, ease: 'power1.out' }, '+=.05')
    .to(zoomRects, { autoAlpha: 0, duration: 0.01, stagger: 0.07 }, '>-0.2')
    .to('#w1', { autoAlpha: 1, duration: 0.01 }, '<')
    .set(icon, { attr: { 'data-on': 0 } }, '<')
    .to(cursor, { x: () => stage.clientWidth * 0.82, y: () => stage.clientHeight * 0.86, duration: 0.5 }, '<')
    .to({}, { duration: 0.9 });
}
