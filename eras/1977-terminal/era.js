/**
 * 1977 · Terminal
 * init: digita whoami / função como num terminal de fósforo verde
 * cena: ao rolar, a tela "desliga" como um CRT (encolhe até virar uma linha)
 */
import { $, reduceMotion } from '../../js/core/dom.js';
import { createScene } from '../../js/core/scene.js';

const LINES = [
  // prompt "$" como nos shells Unix dos anos 70 (o formato usuario@host:~$ só veio nos anos 90)
  { cls: 'p', t: '$ whoami' },
  { cls: 'big', t: 'Vinícius' },
  { cls: 'p', t: '$ cat funcao.txt' },
  { cls: 'role', t: 'Desenvolvedor back-end — TypeScript, Node.js, arquitetura de software e inteligência artificial' },
  { cls: 'p', t: '$ ' },
];

const cursor = () => Object.assign(document.createElement('span'), { className: 'cur' });

export function init() {
  const out = $('#tOut');
  const showHint = () => $('#hint').classList.add('show');

  if (reduceMotion) {
    LINES.forEach((l) => out.appendChild(Object.assign(document.createElement('div'), { className: l.cls, textContent: l.t })));
    out.lastChild.appendChild(cursor());
    showHint();
    return;
  }

  let li = 0;
  const nextLine = () => {
    if (li >= LINES.length) { out.lastChild.appendChild(cursor()); showHint(); return; }
    const line = LINES[li++];
    const div = Object.assign(document.createElement('div'), { className: line.cls });
    out.appendChild(div);
    const cur = cursor();
    const isCommand = line.cls === 'p';
    let i = 0;
    const tick = () => {
      div.textContent = line.t.slice(0, ++i);
      div.appendChild(cur);
      if (i < line.t.length) setTimeout(tick, isCommand ? 45 + Math.random() * 50 : 22);
      else { cur.remove(); setTimeout(nextLine, isCommand ? 260 : 420); }
    };
    setTimeout(tick, 200);
  };
  nextLine();
}

export function scene() {
  createScene('terminal', '100%')
    .to('#hint', { opacity: 0, duration: 0.1 })
    .to('#crt', { scaleY: 0.006, filter: 'brightness(3)', ease: 'power2.in', duration: 0.55 })
    .set('#crtLine', { opacity: 1 })
    .to('#crt', { opacity: 0, duration: 0.05 }, '<')
    .to('#crtLine', { scaleX: 0, ease: 'power3.in', duration: 0.35 })
    .to('#crtLine', { opacity: 0, duration: 0.05 });
}
