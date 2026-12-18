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
  const text = 'Документ оновлено о ' + hh + ':' + mm + ' | ' + dd + '.' + mo + '.' + yy + ' \u00a0\u2022\u00a0 ';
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

// Генерация декоративного QR-паттерна
const qrCanvas = document.querySelector('.qr-canvas');
if (qrCanvas) {
  const ctx = qrCanvas.getContext('2d');
  const s = qrCanvas.width;
  const m = 6;
  const cell = s / (33 + m * 2);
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
  drawFinder(26, 0);
  drawFinder(0, 26);
  for (let r = 0; r < 33; r++)
    for (let c = 0; c < 33; c++) {
      const inF = (r < 8 && c < 8) || (r < 8 && c > 24) || (r > 24 && c < 8);
      if (!inF && Math.random() < 0.48)
        ctx.fillRect((c + m) * cell, (r + m) * cell, cell, cell);
    }
}
