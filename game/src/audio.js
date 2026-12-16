// audio.js — tiny WebAudio chimes, no audio files needed.
// A rising arpeggio rewards each find and climbs with the streak;
// a soft wooden thunk marks a miss. Starts on first user gesture.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export function playFind(streak) {
  const base = SCALE[Math.min(streak, SCALE.length - 1)];
  tone(base, 0, 0.34, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.16);
  tone(base * 2, 0.14, 0.46, 'sine', 0.1);
}

export function playMiss() {
  tone(164.81, 0, 0.2, 'square', 0.05);
  tone(130.81, 0.05, 0.26, 'sine', 0.12);
}

export function playHint() {
  tone(1318.51, 0, 0.3, 'sine', 0.1);
  tone(1760, 0.12, 0.36, 'sine', 0.08);
}

export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
    tone(f, i * 0.13, 0.6, 'triangle', 0.18));
}

export function playTick() { tone(1567.98, 0, 0.07, 'sine', 0.045); }
export function playClick() { tone(880, 0, 0.09, 'triangle', 0.08); }
