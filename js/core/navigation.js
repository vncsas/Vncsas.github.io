/**
 * Navegação entre épocas. Como cada cena fica fixa durante a rolagem,
 * pular para o "topo" da seção mostraria o começo da animação.
 * Por isso cada época tem um ponto da cena onde o conteúdo já está visível.
 */
import { reduceMotion } from './dom.js';
import { pins } from './scene.js';

/** Fração da cena (0 a 1) onde o conteúdo de cada época já apareceu */
const CONTENT_POINT = {
  educacao: 0.99, sobre: 0.95, experiencia: 0.82, academy: 0.95,
  stack: 0.97, startup: 0.96, projetos: 0.5, contato: 0.99,
};

export function goTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const st = pins[id];
  const top = id === 'terminal'
    ? 0
    : st
      ? st.start + (st.end - st.start) * (CONTENT_POINT[id] ?? 1)
      : target.getBoundingClientRect().top + scrollY;
  scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
}

/** Faz os links #ancora usarem goTo(). `before` roda antes de navegar (ex.: fechar menus). */
export function initAnchorLinks({ before } = {}) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!document.getElementById(id)) return;
    e.preventDefault();
    before?.();
    goTo(id);
  });
}
