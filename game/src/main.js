// main.js — boots Almost Identical, runs the frame loop, wires every control.

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const state = createGameState();
const input = createInputState();
const shotMode = new URLSearchParams(window.location.search).get('shot');
let lastFrameMs = performance.now();
let lastTickSecond = -1;

function openLevelSelect() {
  state.screen = 'levels';
  showLevelSelect(state, (index) => beginLevel(index));
  refreshHud(state);
}

function beginLevel(index) {
  startLevel(state, index);
  hideOverlay();
  refreshHud(state);
}

function handleMark(panelX, panelY) {
  const result = markSpot(state, panelX, panelY);
  if (result === 'found') playFoundChime(state.streak);
  if (result === 'wrong') playWrongBuzz();
  if (state.screen === 'won') {
    playWinFanfare();
    showWinScreen(state, () => beginLevel(state.levelIndex + 1), openLevelSelect);
  } else if (state.screen === 'lost') {
    showLoseScreen(state, () => beginLevel(state.levelIndex), openLevelSelect);
  }
  refreshHud(state);
}

function handleHint() {
  if (useHint(state)) playHintSparkle();
  refreshHud(state);
}

function handlePauseToggle() {
  if (state.screen === 'playing') {
    state.screen = 'paused';
    showPauseScreen(handlePauseToggle, openLevelSelect);
  } else if (state.screen === 'paused') {
    state.screen = 'playing';
    hideOverlay();
  }
  refreshHud(state);
}

bindBoardInput(canvas, input, { onMark: handleMark });
bindKeyboardInput(input, {
  onMark: handleMark,
  onHint: handleHint,
  onPauseToggle: handlePauseToggle,
});
bindHudButtons({
  onHint: handleHint,
  onPauseToggle: handlePauseToggle,
  onLevels: openLevelSelect,
});

// Deterministic screenshot states (?shot=1..4): the real game, frozen mid-hunt.
function applyScreenshotState(shot) {
  const presets = {
    1: { level: 0, found: ['h1', 'h3', 'h5', 'h8'], score: 1000, streak: 4, timeLeft: 102, hints: 3,
      lens: { panelIndex: 0, panelX: 448, panelY: 404 } },
    2: { level: 3, found: ['r1', 'r3', 'r6', 'r9', 'r12'], score: 1900, streak: 5, timeLeft: 47, hints: 2,
      lens: { panelIndex: 1, panelX: 452, panelY: 372 } },
    4: { level: 1, found: ['m3', 'm5'], score: 300, streak: 2, timeLeft: 154, hints: 2,
      hintId: 'm2', lens: { panelIndex: 0, panelX: 300, panelY: 156 } },
  };
  if (shot === '3') {
    state.completedStars.set(0, 3);
    state.completedStars.set(1, 2);
    openLevelSelect();
    return;
  }
  const preset = presets[shot];
  if (!preset) return;
  startLevel(state, preset.level);
  state.elapsedSeconds = 78;
  for (const id of preset.found) {
    state.foundIds.add(id);
    state.foundAtSeconds.set(id, 40);
  }
  state.score = preset.score;
  state.streak = preset.streak;
  state.bestStreak = preset.streak;
  state.timeLeftSeconds = preset.timeLeft;
  state.hintsLeft = preset.hints;
  if (preset.hintId) {
    state.hintTarget = currentLevel(state).differences.find((d) => d.id === preset.hintId);
    state.hintShownAtSeconds = state.elapsedSeconds - 0.7;
  }
  input.lens = preset.lens;
  hideOverlay();
  refreshHud(state);
}

function frame(nowMs) {
  const deltaSeconds = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (!shotMode) {
    tickClock(state, deltaSeconds);
    if (state.screen === 'playing' && state.timeLeftSeconds < 60) {
      const wholeSecond = Math.ceil(state.timeLeftSeconds);
      if (wholeSecond !== lastTickSecond) {
        lastTickSecond = wholeSecond;
        playLastMinuteTick();
      }
    }
    if (state.screen === 'lost' && !document.querySelector('#overlay.shown')) {
      showLoseScreen(state, () => beginLevel(state.levelIndex), openLevelSelect);
    }
    refreshHud(state);
  }
  renderBoard(ctx, state, currentLevel(state), {
    timeSeconds: shotMode ? 2.4 : nowMs / 1000,
    lens: input.lens,
    keyboardCursor: input.keyboardCursor,
  });
  requestAnimationFrame(frame);
}

if (shotMode) {
  applyScreenshotState(shotMode);
} else {
  const startAt = Number(new URLSearchParams(window.location.search).get('level'));
  if (Number.isInteger(startAt) && LEVELS[startAt]) beginLevel(startAt);
  else openLevelSelect();
}
refreshHud(state);
requestAnimationFrame(frame);
