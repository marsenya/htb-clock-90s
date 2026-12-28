'use strict';
const [hour, minute, second] = ['hour', 'minute', 'second'].map(id => document.getElementById(id));
const turn = (el, deg) => el.setAttribute('transform', `rotate(${deg} 641 361)`);
let tickTimer, idleTimer, lock;

function tick() {
  clearTimeout(tickTimer);
  const now = new Date();
  const s = now.getSeconds();
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  turn(second, s * 6);   // шаг раз в секунду, как в оригинале
  turn(minute, m * 6);
  turn(hour, h * 30);
  // следующий шаг точно на границе секунды
  tickTimer = setTimeout(tick, 1000 - now.getMilliseconds() + 5);
}

async function keepAwake() {
  try { lock = await navigator.wakeLock?.request('screen'); } catch { /* не поддерживается */ }
}

function toggleFullscreen() {
  const root = document.documentElement;
  if (document.fullscreenElement) document.exitFullscreen();
  else root.requestFullscreen?.().catch(() => {});
}

function wakeCursor() {
  document.body.classList.remove('idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.body.classList.add('idle'), 2500);
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { tick(); keepAwake(); }
});
document.addEventListener('dblclick', toggleFullscreen);
document.addEventListener('keydown', e => { if (e.code === 'KeyF') toggleFullscreen(); });
document.addEventListener('pointermove', wakeCursor);

tick();
keepAwake();
wakeCursor();
