// ── Particles ──────────────────────────────────────────────
const particleContainer = document.getElementById('particles');

for (let i = 0; i < 25; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left            = Math.random() * 100 + '%';
  p.style.animationDuration = (6 + Math.random() * 12) + 's';
  p.style.animationDelay    = (Math.random() * 15) + 's';
  p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
  particleContainer.appendChild(p);
}

// ── DOM refs ───────────────────────────────────────────────
const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl    = document.getElementById('ampm');
const msBarEl   = document.getElementById('ms-bar');
const msValueEl = document.getElementById('ms-value');
const dateEl    = document.getElementById('date');
const tzEl      = document.getElementById('timezone');

// ── Constants ──────────────────────────────────────────────
const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

let prevSec = -1;
let prevMin = -1;

// ── Helpers ────────────────────────────────────────────────
function pad(n) {
  return String(n).padStart(2, '0');
}

function pulse(el) {
  el.classList.remove('tick');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('tick');
}

// ── Main update ────────────────────────────────────────────
function updateClock() {
  const now  = new Date();
  const h24  = now.getHours();
  const min  = now.getMinutes();
  const sec  = now.getSeconds();
  const ms   = now.getMilliseconds();
  const h12  = h24 % 12 || 12;

  // Hours & AM/PM — updates every minute so no pulse needed
  hoursEl.textContent = pad(h12);
  ampmEl.textContent  = h24 < 12 ? 'AM' : 'PM';

  // Minutes — animate only on change
  if (min !== prevMin) {
    minutesEl.textContent = pad(min);
    pulse(minutesEl);
    prevMin = min;
  }

  // Seconds — animate only on change
  if (sec !== prevSec) {
    secondsEl.textContent = pad(sec);
    pulse(secondsEl);
    prevSec = sec;
  }

  // Milliseconds bar
  msBarEl.style.width   = ((ms / 999) * 100) + '%';
  msValueEl.textContent = String(ms).padStart(3, '0');

  // Date
  dateEl.textContent =
    `${DAYS[now.getDay()]}  ·  ${MONTHS[now.getMonth()]} ${now.getDate()},  ${now.getFullYear()}`;

  // Timezone
  const tz     = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offset = -now.getTimezoneOffset();
  const sign   = offset >= 0 ? '+' : '-';
  const abs    = Math.abs(offset);
  tzEl.textContent = `${tz}  ·  UTC${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
}

// ── Loop ───────────────────────────────────────────────────
(function loop() {
  updateClock();
  requestAnimationFrame(loop);
})();