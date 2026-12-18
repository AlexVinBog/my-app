const tabs = [...document.querySelectorAll('.tab')];
const screens = [...document.querySelectorAll('.screen')];
const bar = document.querySelector('.tabs');

function open(name) {
  tabs.forEach((tab, i) => {
    if (tab.dataset.screen === name) {
      tab.setAttribute('aria-current', 'page');
      bar.style.setProperty('--tab', i);
      document.title = tab.textContent.trim();
    } else {
      tab.removeAttribute('aria-current');
    }
  });
  screens.forEach((screen) => { screen.hidden = screen.id !== name; });
  window.scrollTo(0, 0);
}

tabs.forEach((tab) => tab.addEventListener('click', () => open(tab.dataset.screen)));

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

// Бегущая строка с живой датой и временем
function updateMarquee() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const mo = String(now.getMonth() + 1).padStart(2, '0');
  const yy = now.getFullYear();
  const text = 'Документ оновлено о ' + hh + ':' + mm + ' | ' + dd + '.' + mo + '.' + yy + '  \u2022  ';
  document.querySelectorAll('.marquee span').forEach((s) => { s.textContent = text; });
}
updateMarquee();
setInterval(updateMarquee, 10000);

// 3D-переворот карточки
const cardFlip = document.getElementById('cardFlip');
if (cardFlip) {
  cardFlip.addEventListener('click', (e) => {
    if (e.target.closest('.photo-add, .add')) return;
    cardFlip.classList.toggle('flipped');
  });
}

// Дата на обратной стороне карточки (берём «Срок действия» с лицевой)
const factsDD = document.querySelectorAll('.facts dd');
const qrDateEl = document.querySelector('.qr-date');
if (factsDD.length >= 2 && qrDateEl) {
  const raw = factsDD[1].textContent.replace('До ', '').trim();
  const parts = raw.split('.');
  if (parts.length === 3) {
    const months = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
    qrDateEl.textContent = parseInt(parts[0], 10) + ' ' + months[parseInt(parts[1], 10) - 1] + ' ' + parts[2];
  } else {
    qrDateEl.textContent = raw;
  }
}

// Генерация декоративного QR-паттерна
const qrCanvas = document.querySelector('.qr-canvas');
if (qrCanvas) {
  const ctx = qrCanvas.getContext('2d');
  const s = qrCanvas.width;
  const n = 45;
  const m = 4;
  const cell = s / (n + m * 2);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = '#000';
  function drawFinder(ox, oy) {
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 7; c++) {
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        if (edge || inner) ctx.fillRect((ox + c + m) * cell, (oy + r + m) * cell, cell, cell);
      }
  }
  drawFinder(0, 0);
  drawFinder(n - 7, 0);
  drawFinder(0, n - 7);
  function drawAlign(cx, cy) {
    for (let r = -2; r <= 2; r++)
      for (let c = -2; c <= 2; c++) {
        const edge = Math.abs(r) === 2 || Math.abs(c) === 2;
        if (edge || (r === 0 && c === 0))
          ctx.fillRect((cx + c + m) * cell, (cy + r + m) * cell, cell, cell);
      }
  }
  const ap = [6, 22, 38];
  for (const ay of ap)
    for (const ax of ap) {
      const inF = (ay < 8 && ax < 8) || (ay < 8 && ax > n - 8) || (ay > n - 8 && ax < 8);
      if (!inF) drawAlign(ax, ay);
    }
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const inF = (r < 8 && c < 8) || (r < 8 && c > n - 8) || (r > n - 8 && c < 8);
      if (!inF && Math.random() < 0.48)
        ctx.fillRect((c + m) * cell, (r + m) * cell, cell, cell);
    }
}
