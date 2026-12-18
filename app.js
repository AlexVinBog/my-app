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

