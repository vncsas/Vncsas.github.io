/** Finder "Projetos": grade de ícones; clicar abre a pré-visualização (Quick Look). */
import { $, $$, esc } from '../../../js/core/dom.js';
import { openWin } from '../../../js/core/windows.js';
import { PROJECTS } from '../../../js/data/projects.js';

export function initFinder() {
  const grid = $('#fgrid');
  grid.innerHTML = Object.entries(PROJECTS)
    .map(([key, p]) => `<button class="fi" data-ql="${key}"><i><b style="background:${p.c}">${esc(p.ic)}</b></i><span>${esc(p.t)}</span></button>`)
    .join('');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ql]');
    if (!btn) return;
    $$('#fgrid .fi').forEach((x) => x.classList.toggle('sel', x === btn));
    const p = PROJECTS[btn.dataset.ql];
    $('#fstat').textContent = `${p.t} — ${p.k}`;
    $('#qlT').textContent = p.t;
    $('#ql').innerHTML = `<div class="k">${esc(p.k)}</div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="tags">${p.s.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`;
    openWin('mQL');
  });
}
