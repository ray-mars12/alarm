const heart = document.getElementById('heart');
const countEl = document.getElementById('count');
const statusText = document.getElementById('statusText');
const bottomBtn = document.getElementById('bottomBtn');

const alarmSound = new Audio('alarm.mp3'); // ← твой файл музыки

let isAlarmOn = true;
let isSearching = false;

function startSearch() {
  if (!isAlarmOn || isSearching) return;

  isSearching = true;
  statusText.textContent = "Ищем в радиусе 10 метров...";
  countEl.textContent = "0";

  setTimeout(() => {
    if (!isAlarmOn) {
      isSearching = false;
      return;
    }

    countEl.textContent = "1";
    statusText.textContent = "1 человек в радиусе 10 метров любит тебя!";

    heart.style.transform = 'translate(-50%, -50%) scale(1.45)';
    setTimeout(() => heart.style.transform = 'translate(-50%, -50%) scale(1)', 800);

    document.querySelectorAll('.ring').forEach(ring => {
      ring.style.animation = 'none';
      void ring.offsetWidth;
      ring.style.animation = 'ringPulse 2.5s infinite ease-out';
    });

    // Музыка
    alarmSound.currentTime = 0;
    alarmSound.play().catch(() => {});

    isSearching = false;
  }, 10000);
}

heart.addEventListener('click', startSearch);
bottomBtn.addEventListener('click', startSearch);