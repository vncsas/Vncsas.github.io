/**
 * 1981 · Modo texto (educação)
 * init: clicar num arquivo (ou usar ↑ ↓) mostra o conteúdo no visualizador;
 *       F1 abre a ajuda.
 * cena: digita comandos no DOS, abre o gerenciador de arquivos e a barra de
 *       seleção passa por cada arquivo, mostrando o conteúdo ao lado.
 */
import { $, $$ } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

const rows = () => $$('#educacao .row');
const details = () => $$('#educacao .det');

/** Marca o arquivo `index` como selecionado e mostra o conteúdo dele */
function select(index, { focus = false } = {}) {
  const list = rows();
  const i = (index + list.length) % list.length;
  list.forEach((row, k) => {
    row.dataset.on = k === i ? '1' : '0';
    row.setAttribute('aria-selected', String(k === i));
  });
  details().forEach((det, k) => { det.dataset.on = k === i ? '1' : '0'; });
  $('#dosView').scrollTop = 0;
  if (focus) list[i].focus({ preventScroll: true });
}

const current = () => rows().findIndex((row) => row.dataset.on === '1');

export function init() {
  rows().forEach((row, i) => row.addEventListener('click', () => select(i, { focus: true })));

  // Setas só quando a época de educação está na tela
  document.addEventListener('keydown', (e) => {
    if (document.body.dataset.era !== '1') return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    select(current() + (e.key === 'ArrowDown' ? 1 : -1), { focus: true });
  });

  $$('#educacao [data-fk="help"]').forEach((btn) =>
    btn.addEventListener('click', () => { $('#dosHelp').hidden = !$('#dosHelp').hidden; }));
}

export function scene() {
  const list = rows();
  const dets = details();
  const commands = $$('#dosboot .ln');

  gsap.set('#dosboot', { autoAlpha: 1 });
  gsap.set(commands, { clipPath: 'inset(0 100% 0 0)' });
  gsap.set([...list, ...dets], { attr: { 'data-on': 0 } });
  gsap.set('#educacao .dos', { autoAlpha: 0 });

  const tl = createScene('educacao', '280%');
  commands.forEach((c) => tl.to(c, { clipPath: 'inset(0 0% 0 0)', ease: 'steps(18)', duration: 0.3 }).to({}, { duration: 0.12 }));
  tl.to('#dosboot', { autoAlpha: 0, duration: 0.03 })
    .to('#educacao .dos', { autoAlpha: 1, duration: 0.03 }, '<')
    .fromTo('#educacao .pan', { scaleY: 0 }, { scaleY: 1, ease: 'steps(8)', duration: 0.3, stagger: 0.1 });

  // a barra de seleção desce arquivo por arquivo
  list.forEach((row, i) => {
    tl.set([row, dets[i]], { attr: { 'data-on': 1 } }, '+=.15');
    if (i) tl.set([list[i - 1], dets[i - 1]], { attr: { 'data-on': 0 } }, '<');
    tl.to({}, { duration: 0.35 });
  });

  // termina de volta na faculdade, o arquivo principal
  const main = 2;
  tl.set([list.at(-1), dets.at(-1)], { attr: { 'data-on': 0 } }, '+=.1')
    .set([list[main], dets[main]], { attr: { 'data-on': 1 } }, '<')
    .to({}, { duration: 0.4 });
}
