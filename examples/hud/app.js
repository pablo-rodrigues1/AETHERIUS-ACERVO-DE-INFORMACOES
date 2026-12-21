// SPDX-License-Identifier: MIT
import { createChannel, EVENT_NAME } from '../../packages/skymp-ui-bridge/index.js';

const el = id => document.getElementById(id);
const labels = {
  en: {
    lang: 'Português', label: 'FIELD EXERCISE  /  01', heading: 'Cross the pass',
    help: 'Advance along the trail or simulate a delivery error. Only valid, newer updates move the marker.',
    'map-name': 'Route through five trail markers', station: 'CHECKPOINT', console: 'Bridge monitor',
    seqLabel: 'Accepted sequence', droppedLabel: 'Dropped', next: 'Next checkpoint →',
    duplicate: 'Replay', invalid: 'Bad data', reset: 'Reset session', mode: 'Offline simulation'
  },
  pt: {
    lang: 'English', label: 'EXERCÍCIO DE CAMPO  /  01', heading: 'Atravesse a serra',
    help: 'Avance pela trilha ou simule uma falha de entrega. Somente dados válidos e mais recentes movem o marcador.',
    'map-name': 'Percurso com cinco marcos de trilha', station: 'PONTO DE PARADA', console: 'Monitor de mensagens',
    seqLabel: 'Sequência aceita', droppedLabel: 'Descartadas', next: 'Próxima parada →',
    duplicate: 'Repetir', invalid: 'Dado inválido', reset: 'Reiniciar sessão', mode: 'Simulação local'
  }
};
const points = [[72, 259, 'River camp', 'Acampamento'], [175, 152, 'Birch ford', 'Travessia'],
  [282, 133, 'Wind mill', 'Moinho'], [427, 98, 'Stone arch', 'Arco de pedra'], [532, 60, 'Summit', 'Cume']];
const feedback = {
  accepted: ['Snapshot accepted.', 'Atualização aceita.'],
  arrived: ['Route complete. Reset to start a new session.', 'Fim da trilha. Reinicie para começar outra sessão.'],
  stale: ['Duplicate ignored. The marker stays in place.', 'Mensagem repetida. O marcador continua no lugar.'],
  payload: ['Invalid stop rejected. The sequence is still available.', 'Parada inválida. A sequência ainda está disponível.']
};

function svg(parent, tag, attrs) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  el(parent).append(node);
}

for (const [x, y] of [[157, 360], [560, -22], [58, -80], [480, 378]]) {
  for (let i = 1; i < 22; i++) {
    const coords = [];
    for (let j = 0; j < 120; j++) {
      const t = j * Math.PI / 60;
      const r = (i * 11) * (1 + .12 * Math.sin(4 * t) + .08 * Math.cos(7 * t + i * .1));
      coords.push([x + r * Math.cos(t), y + .75 * r * Math.sin(t)].map(n => n.toFixed(1)).join(','));
    }
    svg('contours', 'polygon', { points: coords.join(' ') });
  }
}
for (const [cx, cy] of points) svg('stops', 'circle', { cx, cy, r: 6 });

let lang = navigator.language.startsWith('pt') ? 'pt' : 'en';
let receiver, seq, point, lastWire, dropped, status;
const guard = n => Number.isInteger(n) && n >= 0 && n < points.length;
const sender = createChannel('ridge.view', guard);
function deliver(detail) { window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail })); }

function render() {
  const pt = lang === 'pt';
  document.documentElement.lang = pt ? 'pt-BR' : 'en';
  for (const [id, value] of Object.entries(labels[lang])) el(id).textContent = value;
  el('lang').lang = pt ? 'en' : 'pt-BR';
  el('position').setAttribute('transform', 'translate(' + points[point].slice(0, 2).join(' ') + ')');
  el('name').textContent = points[point][pt ? 3 : 2];
  el('progress').textContent = (point + 1) + ' / ' + points.length;
  el('next').disabled = point === points.length - 1;
  el('seq').textContent = seq;
  el('dropped').textContent = dropped;
  el('status').textContent = feedback[status]?.[pt ? 1 : 0] ?? status;
  el('status').dataset.error = String(status !== 'accepted' && status !== 'arrived');
}

window.addEventListener(EVENT_NAME, event => {
  const frame = receiver.receive(event.detail);
  if (frame.ok) {
    lastWire = event.detail;
    seq = frame.seq;
    point = frame.data;
    status = point === points.length - 1 ? 'arrived' : 'accepted';
  } else {
    dropped++;
    status = frame.reason;
  }
  render();
});

function reset() {
  receiver = createChannel('ridge.view', guard);
  dropped = 0;
  deliver(sender.encode(1, 0));
}

el('lang').onclick = () => { lang = lang === 'en' ? 'pt' : 'en'; render(); };
el('next').onclick = () => deliver(sender.encode(seq + 1, point + 1));
el('duplicate').onclick = () => deliver(lastWire);
// Simulate an incompatible producer outside the validated encoder.
el('invalid').onclick = () => deliver(JSON.stringify({ v: 1, channel: 'ridge.view', seq: seq + 1, data: -1 }));
el('reset').onclick = reset;
reset();
