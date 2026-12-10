/** Widgets da área de trabalho (relógio analógico e calendário) e o relógio da barra de menu. */
import { $ } from '../../../js/core/dom.js';

function drawTicks() {
  let marks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    marks += `<line x1="${50 + 40 * Math.sin(a)}" y1="${50 - 40 * Math.cos(a)}" x2="${50 + 44 * Math.sin(a)}" y2="${50 - 44 * Math.cos(a)}" stroke="#1d1d1f" stroke-width="${i % 3 ? 1.2 : 2.4}"/>`;
  }
  $('#ticks').innerHTML = marks;
}

function tick() {
  const d = new Date();
  const s = d.getSeconds();
  const m = d.getMinutes() + s / 60;
  const h = (d.getHours() % 12) + m / 60;
  $('#ss').setAttribute('transform', `rotate(${s * 6} 50 50)`);
  $('#mm').setAttribute('transform', `rotate(${m * 6} 50 50)`);
  $('#hh').setAttribute('transform', `rotate(${h * 30} 50 50)`);
  const day = d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '').replace(',', '');
  $('#macClock').textContent = `${day} ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

function drawCalendar() {
  const today = new Date();
  const y = today.getFullYear();
  const mo = today.getMonth();
  const firstWeekday = new Date(y, mo, 1).getDay();
  const days = new Date(y, mo + 1, 0).getDate();

  $('#calMo').textContent = today.toLocaleDateString('pt-BR', { month: 'long' });
  let html = `<tr>${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d) => `<th>${d}</th>`).join('')}</tr><tr>`;
  for (let i = 0; i < firstWeekday; i++) html += '<td></td>';
  for (let d = 1; d <= days; d++) {
    html += `<td class="${d === today.getDate() ? 't' : ''}"><span>${d}</span></td>`;
    if ((d + firstWeekday) % 7 === 0 && d < days) html += '</tr><tr>';
  }
  $('#cal').innerHTML = `${html}</tr>`;
}

export function initWidgets() {
  drawTicks();
  drawCalendar();
  tick();
  setInterval(tick, 1000);
}
