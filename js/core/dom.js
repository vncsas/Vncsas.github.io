/**
 * Utilitários de DOM usados em todo o projeto.
 */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** true quando a pessoa pediu menos animação no sistema operacional */
export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Escapa texto antes de juntar numa string de HTML */
export const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Centro de um elemento em coordenadas relativas ao palco (usado para mover cursores) */
export const rel = (el, stage) => {
  const r = el.getBoundingClientRect();
  const s = stage.getBoundingClientRect();
  return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
};

/** Hora atual no formato 22:18 */
export const nowHM = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
