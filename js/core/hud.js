/**
 * HUD: mostra o ano da época atual (contando até a próxima durante a transição)
 * e troca o data-era do <body>, que muda o estilo do contador via CSS.
 */
import { $, $$ } from './dom.js';
import { pins } from './scene.js';

let eras = [];
let years = [];
let current = -1;

const startOf = (i) => (pins[eras[i].id] ? pins[eras[i].id].start : eras[i].getBoundingClientRect().top + scrollY);

export function updateHud() {
  if (!eras.length) return;
  const middle = scrollY + innerHeight * 0.5;
  let i = 0;
  while (i < eras.length - 1 && startOf(i + 1) <= middle) i++;

  let year = years[i];
  if (i < eras.length - 1) {
    const next = startOf(i + 1);
    const p = Math.min(1, Math.max(0, (scrollY - (next - innerHeight)) / innerHeight));
    year = Math.round(years[i] + (years[i + 1] - years[i]) * p);
  }
  $('#year').textContent = year;

  if (i !== current) {
    current = i;
    document.body.dataset.era = eras[i].dataset.era;
    $('#eraName').textContent = eras[i].dataset.name;
    $$('.rail a').forEach((dot, k) => dot.classList.toggle('on', k === i));
  }
}

export function initHud() {
  eras = $$('section.era');
  years = eras.map((e) => Number(e.dataset.year));
  addEventListener('scroll', updateHud, { passive: true });
  addEventListener('resize', updateHud);
  updateHud();
}
