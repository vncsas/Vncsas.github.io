/**
 * Gerenciador de janelas compartilhado por todas as épocas.
 *
 * Funciona por atributos no HTML, sem precisar de JS em cada época:
 *   data-open="id"    abre a janela com esse id
 *   data-close        fecha a janela (.wm) mais próxima
 *   data-drag         área que arrasta a janela (barra de título)
 *   data-menu="id"    abre/fecha um menu Iniciar
 *   data-go="id"      navega até uma época
 *   data-href="url"   abre um link externo
 *   data-proj="key"   ação registrada por uma época (detalhe de projeto)
 *
 * Ações específicas de cada época são registradas com onAction(nome, fn).
 */
import { $, $$, reduceMotion } from './dom.js';

let zTop = 100;
const actions = {};

/** Registra uma ação: 'go', 'proj' ou 'escape' */
export const onAction = (name, fn) => { actions[name] = fn; };

export function front(win) {
  win.style.zIndex = ++zTop;
  const appName = $('#appName');
  if (win.dataset.app && appName) appName.textContent = win.dataset.app;
}

/** Marca na dock do Mac quais apps estão com janela aberta */
export function syncDock() {
  $$('#dock [data-open]').forEach((item) => {
    const win = document.getElementById(item.dataset.open);
    item.classList.toggle('run', Boolean(win) && !win.hidden);
  });
}

export function openWin(id) {
  const win = document.getElementById(id);
  if (!win) return;
  const wasHidden = win.hidden;
  win.hidden = false;
  front(win);
  if (window.gsap && !reduceMotion && (wasHidden || getComputedStyle(win).opacity === '0')) {
    gsap.fromTo(win, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });
  } else if (window.gsap) {
    gsap.set(win, { autoAlpha: 1 });
  }
  syncDock();
}

export function closeWin(win) {
  const done = () => { win.hidden = true; syncDock(); };
  if (window.gsap && !reduceMotion) {
    gsap.to(win, { autoAlpha: 0, scale: 0.94, duration: 0.15, onComplete: () => { done(); gsap.set(win, { autoAlpha: 1, scale: 1 }); } });
  } else {
    done();
  }
}

export function closeMenus(except) {
  $$('#smenu, #xpmenu').forEach((m) => { if (m !== except) m.classList.remove('open'); });
  const start95 = $('#startBtn');
  if (start95) start95.dataset.on = $('#smenu')?.classList.contains('open') ? '1' : '0';
}

function openExternal(url) {
  const a = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener' });
  a.click();
}

function activate(el, e) {
  const d = el.dataset;
  if (d.menu) { const m = document.getElementById(d.menu); m.classList.toggle('open'); closeMenus(m); return; }
  if (d.open) { closeMenus(); openWin(d.open); return; }
  if (d.go) { closeMenus(); actions.go?.(d.go); return; }
  if (d.href) { closeMenus(); openExternal(d.href); return; }
  if (el.hasAttribute('data-close')) { e.stopPropagation(); closeWin(el.closest('.wm')); return; }
  if (d.proj) { actions.proj?.(d.proj, el); }
}

const ACTIONABLE = '[data-menu],[data-open],[data-go],[data-href],[data-close],[data-proj]';

export function initWindowManager() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest(ACTIONABLE);
    if (el) { activate(el, e); return; }
    if (!e.target.closest('.smenu,.xpm')) closeMenus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMenus(); actions.escape?.(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) {
      e.preventDefault();
      activate(e.target, e);
    }
  });

  // Arrastar: usa a propriedade CSS `translate`, separada do `transform`
  // que o GSAP anima, para as duas coisas não brigarem.
  let drag = null;
  document.addEventListener('pointerdown', (e) => {
    const win = e.target.closest('.wm');
    if (win) front(win);
    const handle = e.target.closest('[data-drag]');
    if (!handle || e.target.closest('[data-close],button,a,input')) return;
    const target = handle.closest('.wm');
    const [tx = 0, ty = 0] = (target.style.translate || '0px 0px').split(' ').map(parseFloat);
    drag = { win: target, x: e.clientX - tx, y: e.clientY - ty };
    handle.setPointerCapture(e.pointerId);
  });
  document.addEventListener('pointermove', (e) => {
    if (drag) drag.win.style.translate = `${e.clientX - drag.x}px ${e.clientY - drag.y}px`;
  });
  document.addEventListener('pointerup', () => { drag = null; });

  syncDock();
}
