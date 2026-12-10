/**
 * 1981 · Modo texto (educação)
 * cena: digita comandos no DOS, abre um gerenciador de arquivos
 * e a barra de seleção passa por cada formação, mostrando o detalhe ao lado.
 */
import { $$ } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

export function scene() {
  const rows = $$('#educacao .row');
  const details = $$('#educacao .det');
  const commands = $$('#dosboot .ln');

  gsap.set('#dosboot', { autoAlpha: 1 });
  gsap.set(commands, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set([...rows, ...details], { attr: { 'data-on': 0 } });
  gsap.set('#educacao .dos', { autoAlpha: 0 });

  const tl = createScene('educacao', '220%');
  commands.forEach((c) => tl.to(c, { clipPath: 'inset(0 0% 0 0)', ease: 'steps(18)', duration: 0.3 }).to({}, { duration: 0.12 }));
  tl.to('#dosboot', { autoAlpha: 0, duration: 0.03 })
    .to('#educacao .dos', { autoAlpha: 1, duration: 0.03 }, '<')
    .fromTo('#educacao .pan', { scaleY: 0 }, { scaleY: 1, ease: 'steps(8)', duration: 0.3, stagger: 0.1 });

  rows.forEach((row, i) => {
    tl.set([row, details[i]], { attr: { 'data-on': 1 } }, '+=.2');
    if (i) tl.set([rows[i - 1], details[i - 1]], { attr: { 'data-on': 0 } }, '<');
    tl.to({}, { duration: 0.4 });
  });
  tl.to({}, { duration: 0.2 });
}
