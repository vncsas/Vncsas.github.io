/** Dock: ícones crescem conforme a distância do mouse (efeito lupa). */
import { $, reduceMotion } from '../../../js/core/dom.js';

export function initDock() {
  if (!matchMedia('(pointer:fine)').matches || reduceMotion) return;
  const dock = $('#dock');
  const items = [...dock.querySelectorAll('.dk')];

  dock.addEventListener('pointermove', (e) => {
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const distance = Math.abs(e.clientX - (r.left + r.width / 2));
      item.style.setProperty('--s', (1 + Math.max(0, 0.6 * (1 - distance / 140))).toFixed(3));
    });
  });
  dock.addEventListener('pointerleave', () => items.forEach((item) => item.style.setProperty('--s', 1)));
}
