/**
 * 2013 · Design plano (projetos)
 * init: clicar num bloco abre a tela de detalhes do projeto
 * cena: "Olá." colorido, os blocos entram e deslizam de lado com a rolagem.
 */
import { $, esc, reduceMotion } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';
import { onAction } from '../../js/core/windows.js';
import { PROJECTS } from '../../js/data/projects.js';

let lastTile = null;

function showProject(key, tile) {
  const p = PROJECTS[key];
  if (!p) return;
  lastTile = tile;
  const panel = $('#mdet');
  panel.style.background = p.c;
  $('#mdK').textContent = p.k;
  $('#mdT').textContent = p.t;
  $('#mdD').textContent = p.d;
  $('#mdS').innerHTML = p.s.map((x) => `<span>${esc(x)}</span>`).join('');
  panel.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('on')));
  $('#mback').focus({ preventScroll: true });
}

function hideProject() {
  const panel = $('#mdet');
  if (panel.hidden) return;
  panel.classList.remove('on');
  setTimeout(() => { panel.hidden = true; }, reduceMotion ? 0 : 450);
  lastTile?.focus({ preventScroll: true });
}

export function init() {
  onAction('proj', showProject);
  onAction('escape', hideProject);
  $('#mback').addEventListener('click', hideProject);
}

export function scene() {
  const track = $('#track');
  const viewport = track.parentElement;

  gsap.set('#hello', { autoAlpha: 1 });

  createScene('projetos', '260%')
    .to({}, { duration: 0.3 })
    .to('#hello', { autoAlpha: 0, scale: 1.08, duration: 0.4 })
    .fromTo('.m-head > *', { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.1, duration: 0.4, ease: 'power3.out' }, '<.1')
    .fromTo('.tile', { autoAlpha: 0, rotateY: -70, x: 80, transformOrigin: 'left center' }, { autoAlpha: 1, rotateY: 0, x: 0, stagger: 0.05, duration: 0.4, ease: 'power3.out' }, '<.1')
    .to(track, { x: () => Math.min(0, -(track.scrollWidth - viewport.clientWidth)), ease: 'none', duration: 1.6 })
    .to({}, { duration: 0.3 });
}
