// hud.js — the DOM frame: big counter, timer bar, and the overlay screens.

const elements = {};
for (const id of ['level-name', 'left-count', 'score', 'streak', 'timer-text', 'timer-fill',
  'timer-note', 'hint-button', 'hint-count', 'pause-button', 'levels-button', 'overlay']) {
  elements[id] = document.getElementById(id);
}

function formatClock(totalSeconds) {
  const whole = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function refreshHud(state) {
  const level = currentLevel(state);
  elements['level-name'].textContent = level.name;
  elements['left-count'].textContent = String(remainingCount(state));
  elements.score.textContent = String(state.score);
  elements.streak.textContent = state.streak > 1 ? `×${Math.min(state.streak, 5)} 🔥` : '×1';
  elements['timer-text'].textContent = formatClock(state.timeLeftSeconds);
  const ratio = Math.max(0, state.timeLeftSeconds / level.timeSeconds);
  elements['timer-fill'].style.width = `${ratio * 100}%`;
  elements['timer-fill'].classList.toggle('danger', state.timeLeftSeconds < 60);
  elements['timer-note'].textContent = state.timeLeftSeconds < 60 && state.screen === 'playing'
    ? 'LAST MINUTE — hurry!' : 'beat the dusk';
  elements['hint-count'].textContent = String(state.hintsLeft);
  const hintCooling = state.elapsedSeconds < state.hintReadyAtSeconds;
  elements['hint-button'].disabled = state.hintsLeft <= 0 || hintCooling || state.screen !== 'playing';
  elements['hint-button'].firstChild.textContent = hintCooling
    ? `HINT ${Math.ceil(state.hintReadyAtSeconds - state.elapsedSeconds)}s ` : 'HINT ';
  elements['pause-button'].textContent = state.screen === 'paused' ? '▶' : '❚❚';
}

function showOverlay(html) {
  elements.overlay.innerHTML = html;
  elements.overlay.classList.add('shown');
}

function hideOverlay() {
  elements.overlay.classList.remove('shown');
  elements.overlay.innerHTML = '';
}

function showLevelSelect(state, onPickLevel) {
  const cards = LEVELS.map((level, index) => {
    const stars = state.completedStars.get(index) || 0;
    const starText = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';
    return `<button class="level-card" data-level="${index}" type="button">
      <canvas width="300" height="260"></canvas>
      <h3>${index + 1}. ${level.name}</h3>
      <p>${level.tagline}</p>
      <div class="meta"><span class="diff">${level.difficulty}</span>
      <span>${level.differences.length} differences</span><span>${starText}</span></div>
    </button>`;
  }).join('');
  showOverlay(`<div class="overlay-panel">
    <h2>ALMOST IDENTICAL</h2>
    <p>Two pictures. One of them is lying. Hunt down every difference before the dusk
    timer runs out — the Twin Lens mirrors your magnifier onto the other picture.</p>
    <div class="level-grid">${cards}</div>
  </div>`);
  elements.overlay.querySelectorAll('.level-card').forEach((card) => {
    const index = Number(card.dataset.level);
    renderLevelThumbnail(card.querySelector('canvas'), LEVELS[index]);
    card.addEventListener('click', () => onPickLevel(index));
  });
}

function showWinScreen(state, onNext, onLevels) {
  const level = currentLevel(state);
  const stars = starsForResult(state);
  const starHtml = '★'.repeat(stars) + `<span class="dim">${'★'.repeat(3 - stars)}</span>`;
  const isLast = state.levelIndex >= LEVELS.length - 1;
  showOverlay(`<div class="overlay-panel">
    <h2>PICTURE PERFECT!</h2>
    <div class="stars">${starHtml}</div>
    <p>Every one of the ${level.differences.length} differences in <b>${level.name}</b> found
    with ${formatClock(state.timeLeftSeconds)} to spare.<br>
    Score <b>${state.score}</b> · best streak ×${Math.min(state.bestStreak, 5)} ·
    mistakes ${state.mistakes} · total ${state.totalScore}</p>
    <div>
      ${isLast ? '' : '<button id="next-level" type="button">NEXT PICTURE ▶</button>'}
      <button id="back-levels" type="button">ALL LEVELS</button>
    </div>
  </div>`);
  const nextButton = document.getElementById('next-level');
  if (nextButton) nextButton.addEventListener('click', onNext);
  document.getElementById('back-levels').addEventListener('click', onLevels);
}

function showLoseScreen(state, onRetry, onLevels) {
  const level = currentLevel(state);
  showOverlay(`<div class="overlay-panel">
    <h2>DUSK WINS…</h2>
    <p>The light faded with <b>${remainingCount(state)} differences</b> still hiding in
    <b>${level.name}</b>. The twin keeps its secrets — this time.</p>
    <div>
      <button id="retry-level" type="button">TRY AGAIN</button>
      <button id="back-levels" type="button">ALL LEVELS</button>
    </div>
  </div>`);
  document.getElementById('retry-level').addEventListener('click', onRetry);
  document.getElementById('back-levels').addEventListener('click', onLevels);
}

function showPauseScreen(onResume, onLevels) {
  showOverlay(`<div class="overlay-panel">
    <h2>PAUSED</h2>
    <p>The pictures wait. No peeking while the clock sleeps.</p>
    <div>
      <button id="resume-game" type="button">RESUME ▶</button>
      <button id="back-levels" type="button">ALL LEVELS</button>
    </div>
  </div>`);
  document.getElementById('resume-game').addEventListener('click', onResume);
  document.getElementById('back-levels').addEventListener('click', onLevels);
}

function bindHudButtons(handlers) {
  elements['hint-button'].addEventListener('click', handlers.onHint);
  elements['pause-button'].addEventListener('click', handlers.onPauseToggle);
  elements['levels-button'].addEventListener('click', handlers.onLevels);
}
