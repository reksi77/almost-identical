// audio.js — tiny WebAudio chimes, synthesized live so the game ships no sound files.

let audioContext = null;

function ensureAudioContext() {
  if (audioContext === null) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) audioContext = new AudioCtor();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, startDelay, duration, type, volume) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const startAt = ctx.currentTime + startDelay;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(0, startAt);
  gain.gain.linearRampToValueAtTime(volume, startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.05);
}

function playFoundChime(streak) {
  const base = 523.25 * Math.pow(1.0595, Math.min(streak, 8));
  playTone(base, 0, 0.22, 'sine', 0.22);
  playTone(base * 1.335, 0.07, 0.26, 'sine', 0.2);
  playTone(base * 2, 0.14, 0.34, 'triangle', 0.16);
}

function playWrongBuzz() {
  playTone(138, 0, 0.24, 'sawtooth', 0.1);
  playTone(104, 0.05, 0.28, 'sawtooth', 0.09);
}

function playHintSparkle() {
  playTone(1174.66, 0, 0.18, 'sine', 0.14);
  playTone(1567.98, 0.09, 0.24, 'sine', 0.12);
}

function playWinFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => playTone(note, i * 0.13, 0.5, 'triangle', 0.2));
  playTone(1318.5, 0.55, 0.8, 'sine', 0.18);
}

function playLastMinuteTick() {
  playTone(880, 0, 0.07, 'square', 0.05);
}
