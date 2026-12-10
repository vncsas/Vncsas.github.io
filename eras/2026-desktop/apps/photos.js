/** App Fotos: grade de 3 fotos; clicar amplia, "Biblioteca" volta. */
import { $ } from '../../../js/core/dom.js';

export function initPhotos() {
  const grid = $('#pgrid');
  const big = $('#pbig');
  const img = $('#pimg');
  const caption = $('#pcap');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const photo = btn.querySelector('img');
    img.src = photo.src;
    img.alt = photo.alt;
    big.classList.add('on');
    grid.style.display = 'none';
    caption.textContent = btn.dataset.cap;
  });

  $('#pback').addEventListener('click', () => {
    big.classList.remove('on');
    grid.style.display = '';
    caption.textContent = '3 fotos';
  });
}
