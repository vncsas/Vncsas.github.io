/** App Notas: lista à esquerda, texto à direita. */
import { $, $$, esc } from '../../../js/core/dom.js';
import { NOTES } from '../../../js/data/notes.js';

export function initNotes() {
  const list = $('#nlist');
  const text = $('#ntext');
  const date = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

  list.innerHTML = NOTES.map((n, i) => `<button data-n="${i}"><b>${esc(n.t)}</b><span>${esc(n.s)}</span></button>`).join('');

  const show = (i) => {
    text.innerHTML = `<div class="d">${date}</div>${NOTES[i].h}`;
    $$('#nlist button').forEach((b, k) => b.classList.toggle('on', k === i));
  };
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-n]');
    if (btn) show(Number(btn.dataset.n));
  });
  show(0);
}
