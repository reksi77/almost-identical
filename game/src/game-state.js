// game-state.js — one hunt's state and rules: scoring, streaks, penalties, stars.

const WRONG_CLICK_PENALTY_SECONDS = 5;
const HINT_COOLDOWN_SECONDS = 12;

function createGameState() {
  return {
    screen: 'levels', // levels | playing | paused | won | lost
    levelIndex: 0,
    foundIds: new Set(),
    foundAtSeconds: new Map(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: 0,
    hintReadyAtSeconds: 0,
    hintTarget: null,
    hintShownAtSeconds: -99,
    timeLeftSeconds: 0,
    elapsedSeconds: 0,
    wrongMarks: [],
    scorePopups: [],
    shakeUntilSeconds: -1,
    completedStars: new Map(),
    totalScore: 0,
  };
}

function currentLevel(state) {
  return LEVELS[state.levelIndex];
}

function remainingCount(state) {
  return currentLevel(state).differences.length - state.foundIds.size;
}

function startLevel(state, levelIndex) {
  state.levelIndex = levelIndex;
  state.screen = 'playing';
  state.foundIds = new Set();
  state.foundAtSeconds = new Map();
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.hintsLeft = currentLevel(state).hints;
  state.hintReadyAtSeconds = 0;
  state.hintTarget = null;
  state.timeLeftSeconds = currentLevel(state).timeSeconds;
  state.elapsedSeconds = 0;
  state.wrongMarks = [];
  state.scorePopups = [];
}

// Returns 'found' | 'wrong' | 'ignored' so input can play the right sound.
function markSpot(state, panelX, panelY) {
  if (state.screen !== 'playing') return 'ignored';
  const diff = findDifferenceAt(currentLevel(state), panelX, panelY, state.foundIds);
  if (diff) {
    state.foundIds.add(diff.id);
    state.foundAtSeconds.set(diff.id, state.elapsedSeconds);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 * Math.min(state.streak, 5);
    state.score += points;
    state.scorePopups.push({
      x: diff.x, y: diff.y - 30, text: `+${points}`, bornAtSeconds: state.elapsedSeconds,
    });
    if (state.hintTarget && state.hintTarget.id === diff.id) state.hintTarget = null;
    if (remainingCount(state) === 0) finishLevel(state, true);
    return 'found';
  }
  state.streak = 0;
  state.mistakes += 1;
  state.timeLeftSeconds = Math.max(0, state.timeLeftSeconds - WRONG_CLICK_PENALTY_SECONDS);
  state.wrongMarks.push({ x: panelX, y: panelY, bornAtSeconds: state.elapsedSeconds });
  state.shakeUntilSeconds = state.elapsedSeconds + 0.35;
  if (state.timeLeftSeconds <= 0) finishLevel(state, false);
  return 'wrong';
}

function useHint(state) {
  if (state.screen !== 'playing') return null;
  if (state.hintsLeft <= 0 || state.elapsedSeconds < state.hintReadyAtSeconds) return null;
  const unfound = currentLevel(state).differences.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return null;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintTarget = target;
  state.hintShownAtSeconds = state.elapsedSeconds;
  state.hintReadyAtSeconds = state.elapsedSeconds + HINT_COOLDOWN_SECONDS;
  state.streak = 0;
  return target;
}

function tickClock(state, deltaSeconds) {
  if (state.screen !== 'playing') return;
  state.elapsedSeconds += deltaSeconds;
  state.timeLeftSeconds -= deltaSeconds;
  state.wrongMarks = state.wrongMarks.filter((m) => state.elapsedSeconds - m.bornAtSeconds < 0.85);
  state.scorePopups = state.scorePopups.filter((p) => state.elapsedSeconds - p.bornAtSeconds < 1.2);
  if (state.hintTarget && state.elapsedSeconds - state.hintShownAtSeconds > 4) state.hintTarget = null;
  if (state.timeLeftSeconds <= 0) {
    state.timeLeftSeconds = 0;
    finishLevel(state, false);
  }
}

function starsForResult(state) {
  const timeRatio = state.timeLeftSeconds / currentLevel(state).timeSeconds;
  if (state.mistakes === 0 && timeRatio > 0.35) return 3;
  if (state.mistakes <= 3 && timeRatio > 0.12) return 2;
  return 1;
}

function finishLevel(state, won) {
  if (won) {
    const timeBonus = Math.round(state.timeLeftSeconds) * 5;
    state.score += timeBonus;
    state.totalScore += state.score;
    const stars = starsForResult(state);
    const previous = state.completedStars.get(state.levelIndex) || 0;
    state.completedStars.set(state.levelIndex, Math.max(previous, stars));
    state.screen = 'won';
  } else {
    state.screen = 'lost';
  }
}
