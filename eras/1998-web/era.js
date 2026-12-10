/**
 * 1998 · Web discada (DEVMenthors)
 * cena: o navegador abre e a página carrega aos poucos, como na conexão de 56 kbps.
 */
import { $$ } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function scene() {
  const pieces = $$('#academy .b98');

  gsap.set('#w4b', { autoAlpha: 0 });
  gsap.set(pieces, { autoAlpha: 0 });
  gsap.set('#img98', { clipPath: 'inset(0 0 100% 0)' });
  gsap.set('#pb98', { width: '0%' });
  gsap.set('#globe', { attr: { 'data-on': 0 } });

  createScene('academy', '220%')
    .fromTo('#w4b', { autoAlpha: 1, scale: 0.15 }, { immediateRender: false, scale: 1, ease: 'steps(7)', duration: 0.35 })
    .set('#globe', { attr: { 'data-on': 1 } })
    .set('#stat98', { textContent: 'Conectando a devmenthors.unimar...' })
    .to('#url', { color: '#000080', duration: 0.2 })
    .set('#stat98', { textContent: 'Abrindo página: academy.html' }, '+=.1')
    .to('#pb98', { width: '100%', ease: 'steps(20)', duration: 2 })
    .to(pieces, { autoAlpha: 1, stagger: 0.18, duration: 0.04, ease: 'steps(1)' }, '<')
    .to('#img98', { clipPath: 'inset(0 0 0% 0)', ease: 'steps(8)', duration: 0.6 }, '<.3')
    .set('#stat98', { textContent: 'Concluído' })
    .set('#globe', { attr: { 'data-on': 0 } }, '<')
    .to({}, { duration: 0.5 });
}
