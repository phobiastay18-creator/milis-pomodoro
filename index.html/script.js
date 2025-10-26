// --- Elementos del DOM ---
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const progressBar = document.getElementById('progress-bar');
const cycleCount = document.getElementById('cycle-count');
const snoopyImg = document.getElementById('time-study');
const instructions = document.getElementById('instructions');

// --- Variables de control ---
let totalSeconds = 25 * 60;
let fullTime = 25 * 60;
let interval = null;
let running = false;
let isBreak = false;
let pomodoroCount = 1;
const totalPomodoros = 4;

// --- Actualiza pantalla y barra ---
function updateDisplay() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercent = (totalSeconds / fullTime) * 100;
  progressBar.style.width = `${progressPercent}%`;
  cycleCount.textContent = `Pomodoro ${pomodoroCount} de ${totalPomodoros}`;
}

// --- Inicia el temporizador ---
function startTimer() {
  if (running) return;
  running = true;
  startBtn.textContent = "Pause";

  interval = setInterval(() => {
    totalSeconds--;
    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(interval);
      running = false;

      if (!isBreak) {
        if (pomodoroCount < totalPomodoros) {
          alert("¡Terminaste un Pomodoro! Descansa 5 minutos");
          startBreak(false);
        } else {
          alert("¡Completaste los 4 Pomodoros! Toma un descanso largo de 15 minutos");
          startBreak(true);
        }
      } else {
        if (pomodoroCount >= totalPomodoros) {
          pomodoroCount = 1;
        } else {
          pomodoroCount++;
        }
        alert(" ¡Descanso terminado! Vuelve al estudio");
        startStudy();
      }
    }
  }, 1000);
}

// --- Pausa ---
function pauseTimer() {
  clearInterval(interval);
  running = false;
  startBtn.textContent = "Resume";
}

// --- Estudio ---
function startStudy() {
  isBreak = false;
  totalSeconds = 25 * 60;
  fullTime = totalSeconds;
  updateDisplay();
  startBtn.textContent = "Start!";
  progressBar.style.background = "linear-gradient(90deg, #6e9eb9ff, #7ec0d4ff)";
  
  snoopyImg.src = "time study.jpg";
  instructions.textContent = "¡Your duty is not over! Keep going";
}

// --- Descanso ---
function startBreak(isLong) {
  isBreak = true;
  totalSeconds = isLong ? 15 * 60 : 5 * 60;
  fullTime = totalSeconds;
  updateDisplay();
  startBtn.textContent = "Start!";

  if (isLong) {
    // descanso largo
    progressBar.style.background = "linear-gradient(90deg, #abe8fbff, #bbf4f8ff)";
    snoopyImg.src = "festejo.gif";
    instructions.textContent = "Zzz... take a deep rest 💗";
  } else {
    // descanso corto
    progressBar.style.background = "linear-gradient(90deg, #d2f3f9ff, #b1edf5ff)";
    snoopyImg.src = "festejo.gif";
    instructions.textContent = "Stretch your neck, drink water";
  }

  startTimer();
}


startBtn.addEventListener('click', () => {
  if (!running) startTimer();
  else pauseTimer();
});

updateDisplay();
