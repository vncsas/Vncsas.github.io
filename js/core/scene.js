/**
 * Fábrica de cenas: cada época cria uma timeline do GSAP presa à rolagem.
 * O palco fica fixo (pin) enquanto a cena roda, e a posição da rolagem
 * controla o progresso da animação (scrub).
 */
import { reduceMotion } from './dom.js';

/** ScrollTriggers de cada época, por id da seção. Usado pelo HUD e pela navegação. */
export const pins = {};

export const scenesEnabled = () => Boolean(window.gsap && window.ScrollTrigger) && !reduceMotion;

/**
 * @param {string} id      id da <section> da época
 * @param {string} length  quanto de rolagem a cena dura, ex.: '200%' = duas telas
 */
export function createScene(id, length) {
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      id,
      trigger: `#${id}`,
      start: 'top top',
      end: `+=${length}`,
      scrub: 0.7,
      pin: true,
      invalidateOnRefresh: true,
    },
  });
  pins[id] = tl.scrollTrigger;
  return tl;
}
