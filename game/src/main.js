// main.js — game engine, HUD and input for The Midnight Post Train.
// Two cut-paper panels side by side; click (or keyboard-mark) every
// difference before the departure timer runs out. Hints pulse a ring,
// the magnifier lens zooms either panel, streaks multiply the score.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { rr, paper, disc, ring, star, grad, text } from './art-kit.js';
import {
  playFind, playMiss, playHint, playWin, playTick, playClick,
  setMuted, isMuted,
} from './audio.js';

const W = 1280, H = 720;
const PANEL_Y = 116;
const LEFT_X = 24, RIGHT_X = 672;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  scene: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: SCENES[0].time,
  mode: 'playing', // playing | paused | complete | timeout
  hintId: null,
  hintUntil: 0,
  lens: false,
  mouse: { x: -99, y: -99 },
  cross: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  particles: [],
  floaters: [],
  misses: [],
  popAt: new Map(),
  lastTickSecond: -1,
  stars: loadStars(),
  message: '',
  messageUntil: 0,
};

function loadStars() {
  try { return JSON.parse(localStorage.getItem('midnight-post-stars') || '{}'); }
  catch { return {}; }
}
function saveStars() {
  try { localStorage.setItem('midnight-post-stars', JSON.stringify(state.stars)); }
  catch { /* private mode: stars just do not persist */ }
}

function scene() { return SCENES[state.scene]; }
function remaining() { return scene().diffs.length - state.found.size; }

function startScene(index, keepScore = true) {
  state.scene = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.timeLeft = scene().time;
  state.mode = 'playing';
  state.hintId = null;
  state.particles = [];
  state.floaters = [];
  state.misses = [];
  state.popAt = new Map();
  if (!keepScore) state.score = 0;
  say(`${scene().name}. Find ${scene().diffs.length} differences.`);
}

function say(msg) {
  state.message = msg;
  state.messageUntil = performance.now() + 3400;
  statusEl.textContent = msg;
}

function variantSet() {
  return new Set(scene().diffs.map((d) => d.id));
}

function markAt(panel, px, py) {
  if (state.mode !== 'playing') return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) &&
    Math.hypot(px - d.x, py - d.y) <= Math.max(d.r, 30));
  if (hit) {
    state.found.add(hit.id);
    state.popAt.set(hit.id, performance.now());
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    playFind(state.streak - 1);
    burst(LEFT_X + hit.x, PANEL_Y + hit.y);
    burst(RIGHT_X + hit.x, PANEL_Y + hit.y);
    state.floaters.push({
      x: (panel === 0 ? LEFT_X : RIGHT_X) + px, y: PANEL_Y + py - 14,
      text: `+${points}`, born: performance.now(),
    });
    if (state.hintId === hit.id) state.hintId = null;
    say(`Found: ${hit.label}. ${remaining()} left.`);
    if (remaining() === 0) completeScene();
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    playMiss();
    state.misses.push({
      x: (panel === 0 ? LEFT_X : RIGHT_X) + px, y: PANEL_Y + py,
      born: performance.now(),
    });
    say('Not a difference. −5 seconds.');
    if (state.timeLeft <= 0) timeoutScene();
  }
}

function completeScene() {
  state.mode = 'complete';
  const bonus = Math.round(state.timeLeft) * 5;
  state.score += bonus;
  const starsEarned = state.mistakes === 0 && state.hintsUsed === 0 ? 3
    : state.mistakes <= 2 ? 2 : 1;
  state.stars[state.scene] = Math.max(state.stars[state.scene] || 0, starsEarned);
  saveStars();
  playWin();
  for (let i = 0; i < 5; i++)
    burst(220 + i * 210, 220 + (i % 2) * 130, 26);
  say(`Scene complete! Time bonus +${bonus}.`);
}

function timeoutScene() {
  state.mode = 'timeout';
  state.timeLeft = 0;
  say('The train departed. Try the scene again.');
}

function useHint() {
  if (state.mode !== 'playing') return;
  if (state.hintsLeft <= 0) { say('No hints left on this scene.'); return; }
  const unfound = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 3000;
  playHint();
  say('Hint: watch the pulsing ring. (−50)');
}

function burst(x, y, n = 16) {
  const cols = ['#f2d38a', '#f28ab0', '#7fc4e8', '#a8e8a0', '#fff6e0'];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const sp = 1.6 + Math.random() * 3.2;
    state.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2,
      born: performance.now(), life: 750 + Math.random() * 450,
      col: cols[i % cols.length], r: 3 + Math.random() * 4,
    });
  }
}

// ------------------------------------------------------------- drawing
function drawPanel(ox, isRight, now) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  rr(ctx, ox, PANEL_Y, PANEL_W, PANEL_H, 22);
  ctx.fillStyle = '#241a38';
  ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, ox, PANEL_Y, PANEL_W, PANEL_H, 22);
  ctx.clip();
  ctx.translate(ox, PANEL_Y);
  scene().draw(ctx, isRight ? variantSet() : new Set());
  // found markers: gold rings with a numbered badge, popping in
  let n = 0;
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    n += 1;
    const age = now - (state.popAt.get(d.id) || 0);
    const pop = age < 320 ? 1 + Math.sin((age / 320) * Math.PI) * 0.35 : 1;
    const r = Math.max(24, d.r * 0.74) * pop;
    ring(ctx, d.x, d.y, r + 3, 'rgba(36,26,56,0.85)', 7);
    ring(ctx, d.x, d.y, r, '#ffd34e', 5);
    disc(ctx, d.x + r * 0.72, d.y - r * 0.72, 13, '#ffd34e', 2);
    text(ctx, String(n), d.x + r * 0.72, d.y - r * 0.71, 15, '#43302a');
  }
  // hint ring pulses around one unfound difference
  if (state.hintId && now < state.hintUntil) {
    const d = scene().diffs.find((x) => x.id === state.hintId);
    if (d) {
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      ring(ctx, d.x, d.y, 46 * pulse, 'rgba(127,196,232,0.95)', 6);
      ring(ctx, d.x, d.y, 60 * pulse, 'rgba(127,196,232,0.4)', 4);
      star(ctx, d.x, d.y - 62 * pulse, 11, '#7fc4e8', 4);
    }
  }
  ctx.restore();
  // frame + panel label
  rr(ctx, ox, PANEL_Y, PANEL_W, PANEL_H, 22);
  ctx.strokeStyle = isRight ? '#e8b04e' : '#7fc4b8';
  ctx.lineWidth = 4;
  ctx.stroke();
  paper(ctx, ox + 16, PANEL_Y + 14, 118, 34, 17, 'rgba(36,26,56,0.88)', 3);
  text(ctx, isRight ? '◆ CHANGED' : '● ORIGINAL', ox + 75, PANEL_Y + 32, 16,
    isRight ? '#ffd34e' : '#a8e8d8');
}

function drawLens(now) {
  if (!state.lens || state.mode !== 'playing') return;
  const { x, y } = state.mouse;
  const panel = x >= RIGHT_X && x <= RIGHT_X + PANEL_W ? 1
    : x >= LEFT_X && x <= LEFT_X + PANEL_W ? 0 : -1;
  if (panel < 0 || y < PANEL_Y || y > PANEL_Y + PANEL_H) return;
  const ox = panel === 0 ? LEFT_X : RIGHT_X;
  const px = x - ox, py = y - PANEL_Y;
  const R = 104, ZOOM = 1.9;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(x, y);
  ctx.scale(ZOOM, ZOOM);
  ctx.translate(-px, -py);
  scene().draw(ctx, panel === 1 ? variantSet() : new Set());
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    ring(ctx, d.x, d.y, Math.max(26, d.r * 0.82), '#ffd34e', 4);
  }
  ctx.restore();
  ring(ctx, x, y, R, '#f2d38a', 7);
  ring(ctx, x, y, R + 6, 'rgba(36,26,56,0.9)', 4);
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + R * 0.72, y + R * 0.72);
  ctx.lineTo(x + R * 1.12, y + R * 1.12);
  ctx.stroke();
  void now;
}

const buttons = [];
function button(id, x, y, w, h, label, active = false, accent = '#e8b04e') {
  buttons.push({ id, x, y, w, h });
  paper(ctx, x, y, w, h, h / 2, active ? accent : 'rgba(255,246,224,0.13)', 3);
  if (!active) {
    rr(ctx, x, y, w, h, h / 2);
    ctx.strokeStyle = 'rgba(255,246,224,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  }
  text(ctx, label, x + w / 2, y + h / 2 + 1, 19, active ? '#43302a' : '#fff2d8');
}

function drawHud(now) {
  // header
  text(ctx, 'THE MIDNIGHT POST TRAIN', 28, 34, 27, '#f2d38a', 'left');
  text(ctx, `${state.scene + 1}/6 · ${scene().name}`,
    28, 68, 20, '#cfc4e8', 'left', 700);
  text(ctx, scene().sub, 28, 92, 15, '#9a8fc0', 'left', 600);
  // big remaining counter, centre
  const left = remaining();
  paper(ctx, 520, 14, 240, 72, 20, left <= 2 ? '#c94f4f' : '#ffd34e', 5);
  text(ctx, state.mode === 'complete' ? 'ALL FOUND!' : `${left} LEFT`,
    640, 42, state.mode === 'complete' ? 31 : 40, '#43302a');
  // found pips under the counter
  const total = scene().diffs.length;
  const pipW = Math.min(22, 220 / total);
  for (let i = 0; i < total; i++) {
    disc(ctx, 640 - ((total - 1) * pipW) / 2 + i * pipW, 96, 5.5,
      i < state.found.size ? '#ffd34e' : 'rgba(255,246,224,0.28)', 0);
  }
  // score / streak / hints right
  text(ctx, `SCORE ${state.score}`, 1252, 30, 25, '#fff2d8', 'right');
  text(ctx, state.streak >= 2 ? `STREAK ×${state.streak} 🔥` : `BEST ×${Math.max(state.bestStreak, state.streak)}`,
    1252, 60, 19, state.streak >= 2 ? '#ffb84e' : '#cfc4e8', 'right', 700);
  text(ctx, `HINTS ${'✦'.repeat(state.hintsLeft)}${'·'.repeat(3 - state.hintsLeft)}`,
    1252, 86, 18, '#7fc4e8', 'right', 700);
  // timer bar
  const frac = Math.max(0, state.timeLeft / scene().time);
  paper(ctx, 24, 106, W - 48, 8, 4, 'rgba(255,246,224,0.16)', 0);
  const urgent = state.timeLeft <= 20 && state.mode === 'playing';
  const barCol = urgent && Math.floor(now / 300) % 2 === 0 ? '#ff5e5e' : '#7fc4b8';
  if (frac > 0) paper(ctx, 24, 106, (W - 48) * frac, 8, 4, barCol, 0);
  const mm = Math.floor(state.timeLeft / 60);
  const ss = String(Math.floor(state.timeLeft % 60)).padStart(2, '0');
  paper(ctx, 404, 22, 104, 56, 16, 'rgba(255,246,224,0.12)', 3);
  text(ctx, `⏱ ${mm}:${ss}`, 456, 51, 24, urgent ? '#ff8a8a' : '#a8e8d8');
  // footer controls
  buttons.length = 0;
  button('hint', 24, 640, 150, 52, `✦ HINT (${state.hintsLeft})`);
  button('lens', 188, 640, 170, 52, state.lens ? '🔍 LENS ON' : '🔍 LENS', state.lens);
  button('pause', 372, 640, 140, 52, state.mode === 'paused' ? '▶ RESUME' : '❚❚ PAUSE',
    state.mode === 'paused');
  button('restart', 526, 640, 150, 52, '↺ RESTART');
  button('mute', 690, 640, 130, 52, isMuted() ? '🔇 MUTED' : '🔊 SOUND', isMuted());
  // scene chips with earned stars
  for (let i = 0; i < SCENES.length; i++) {
    const x = 852 + i * 68;
    const active = i === state.scene;
    buttons.push({ id: `scene-${i}`, x, y: 640, w: 58, h: 52 });
    paper(ctx, x, 640, 58, 52, 14, active ? '#ffd34e' : 'rgba(255,246,224,0.13)', 3);
    text(ctx, String(i + 1), x + 29, 658, 21, active ? '#43302a' : '#fff2d8');
    const earned = state.stars[i] || 0;
    for (let s = 0; s < 3; s++)
      star(ctx, x + 17 + s * 12, 680, 5.5,
        s < earned ? '#e8a03d' : 'rgba(255,246,224,0.3)', 5);
  }
  // message toast
  if (now < state.messageUntil && state.mode === 'playing') {
    ctx.font = '700 20px "Trebuchet MS", system-ui, sans-serif';
    const w = ctx.measureText(state.message).width + 44;
    paper(ctx, 640 - w / 2, 626 - 44, w, 40, 20, 'rgba(36,26,56,0.92)', 4);
    text(ctx, state.message, 640, 626 - 23, 20, '#fff2d8');
  }
}

function drawOverlay(now) {
  if (state.mode === 'playing') return;
  ctx.fillStyle = 'rgba(20,14,36,0.55)';
  ctx.fillRect(0, PANEL_Y, W, PANEL_H);
  const title = state.mode === 'complete' ? '🎉 SCENE COMPLETE!'
    : state.mode === 'timeout' ? '🚂 THE TRAIN DEPARTED' : '❚❚ PAUSED';
  paper(ctx, 390, 252, 500, 216, 26, '#fff6e0', 8);
  text(ctx, title, 640, 302, 38, '#43302a');
  if (state.mode === 'complete') {
    const earned = state.stars[state.scene] || 1;
    for (let s = 0; s < 3; s++) {
      const pop = 1 + Math.max(0, Math.sin(now / 240 + s)) * 0.12;
      star(ctx, 580 + s * 60, 356, 26 * pop, s < earned ? '#e8a03d' : '#d9cdb2', 5);
    }
    text(ctx, `Score ${state.score} · Best streak ×${state.bestStreak} · ${state.mistakes} misses`,
      640, 402, 20, '#6e5a4a', 'center', 700);
  } else if (state.mode === 'timeout') {
    text(ctx, `${remaining()} differences were still hiding.`, 640, 356, 22, '#6e5a4a', 'center', 700);
    text(ctx, `Score ${state.score}`, 640, 392, 20, '#6e5a4a', 'center', 700);
  } else {
    text(ctx, 'Take a breath. The train waits.', 640, 360, 22, '#6e5a4a', 'center', 700);
  }
  buttons.push({ id: 'overlay-main', x: 500, y: 420, w: 280, h: 0 });
  // (footer buttons stay live; overlay is informational)
}

function drawEffects(now) {
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const p of state.particles) {
    const t = (now - p.born) / 1000;
    const x = p.x + p.vx * t * 60;
    const y = p.y + p.vy * t * 60 + 130 * t * t;
    ctx.globalAlpha = 1 - (now - p.born) / p.life;
    disc(ctx, x, y, p.r, p.col, 0);
  }
  ctx.globalAlpha = 1;
  state.floaters = state.floaters.filter((f) => now - f.born < 1100);
  for (const f of state.floaters) {
    const t = (now - f.born) / 1100;
    ctx.globalAlpha = 1 - t;
    text(ctx, f.text, f.x, f.y - t * 52, 30, '#ffd34e');
  }
  ctx.globalAlpha = 1;
  state.misses = state.misses.filter((m) => now - m.born < 650);
  for (const m of state.misses) {
    const t = (now - m.born) / 650;
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = '#ff5e5e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const r = 17;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y - r); ctx.lineTo(m.x + r, m.y + r);
    ctx.moveTo(m.x + r, m.y - r); ctx.lineTo(m.x - r, m.y + r);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // keyboard crosshair
  if (state.cross.visible && state.mode === 'playing') {
    const ox = state.cross.panel === 0 ? LEFT_X : RIGHT_X;
    const x = ox + state.cross.x, y = PANEL_Y + state.cross.y;
    ring(ctx, x, y, 24, '#7fc4e8', 4);
    ctx.strokeStyle = '#7fc4e8'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 34, y); ctx.lineTo(x - 12, y);
    ctx.moveTo(x + 12, y); ctx.lineTo(x + 34, y);
    ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 12);
    ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 34);
    ctx.stroke();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.mode === 'playing' && !shot) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec <= 10 && sec !== state.lastTickSecond && sec > 0) {
      state.lastTickSecond = sec;
      playTick();
    }
    if (state.timeLeft <= 0) timeoutScene();
  }
  grad(ctx, 0, 0, W, H, '#241a38', '#171126');
  // faint stars in the page background
  for (let i = 0; i < 40; i++) {
    const x = (i * 173) % W, y = (i * 97) % H;
    ctx.globalAlpha = 0.25 + 0.2 * Math.sin(now / 700 + i);
    star(ctx, x, y, 3, '#f2d38a', 4);
  }
  ctx.globalAlpha = 1;
  drawPanel(LEFT_X, false, now);
  drawPanel(RIGHT_X, true, now);
  drawLens(now);
  drawEffects(now);
  drawHud(now);
  drawOverlay(now);
  if (state.mode === 'complete' || state.mode === 'timeout') {
    button('next', 852, 640, 58 * 6 + 12, 52, state.mode === 'timeout'
      ? '↺ TRY AGAIN' : state.scene === SCENES.length - 1
        ? '↺ RIDE AGAIN' : 'NEXT SCENE ▶', true);
  }
  requestAnimationFrame(frame);
}

// --------------------------------------------------------------- input
function toGame(evt) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = rect.left + (rect.width - W * scale) / 2;
  const oy = rect.top + (rect.height - H * scale) / 2;
  return { x: (evt.clientX - ox) / scale, y: (evt.clientY - oy) / scale };
}

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(scale, 0, 0, scale,
    (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
}
addEventListener('resize', resize);
resize();

canvas.addEventListener('pointermove', (evt) => {
  state.mouse = toGame(evt);
});
canvas.addEventListener('pointerdown', (evt) => {
  const { x, y } = toGame(evt);
  state.mouse = { x, y };
  for (const b of [...buttons].reverse()) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && b.h > 0) {
      handleButton(b.id);
      return;
    }
  }
  if (state.mode === 'complete') { startScene(state.scene + 1); return; }
  if (state.mode === 'timeout') { startScene(state.scene); return; }
  if (state.mode !== 'playing') return;
  if (y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
    if (x >= LEFT_X && x <= LEFT_X + PANEL_W) markAt(0, x - LEFT_X, y - PANEL_Y);
    else if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) markAt(1, x - RIGHT_X, y - PANEL_Y);
  }
});

function handleButton(id) {
  playClick();
  if (id === 'hint') useHint();
  else if (id === 'lens') { state.lens = !state.lens; say(state.lens ? 'Magnifier on — hover a panel.' : 'Magnifier off.'); }
  else if (id === 'pause') {
    if (state.mode === 'playing') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'playing';
  } else if (id === 'restart') startScene(state.scene);
  else if (id === 'mute') setMuted(!isMuted());
  else if (id === 'next') startScene(state.scene + 1);
  else if (id.startsWith('scene-')) startScene(Number(id.slice(6)));
}

addEventListener('keydown', (evt) => {
  const key = evt.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'm' || key === 'l') state.lens = !state.lens;
  else if (key === 'p') handleButton('pause');
  else if (key === 'r') startScene(state.scene);
  else if (key >= '1' && key <= '6') startScene(Number(key) - 1);
  else if (key === 'tab') {
    evt.preventDefault();
    state.cross.panel = 1 - state.cross.panel;
    state.cross.visible = true;
  } else if (key.startsWith('arrow')) {
    evt.preventDefault();
    state.cross.visible = true;
    const step = evt.shiftKey ? 42 : 16;
    if (key === 'arrowleft') state.cross.x -= step;
    if (key === 'arrowright') state.cross.x += step;
    if (key === 'arrowup') state.cross.y -= step;
    if (key === 'arrowdown') state.cross.y += step;
    state.cross.x = Math.max(8, Math.min(PANEL_W - 8, state.cross.x));
    state.cross.y = Math.max(8, Math.min(PANEL_H - 8, state.cross.y));
  } else if (key === 'enter' || key === ' ') {
    evt.preventDefault();
    if (state.mode === 'complete') startScene(state.scene + 1);
    else if (state.cross.visible) markAt(state.cross.panel, state.cross.x, state.cross.y);
  }
});

// ------------------------------------------------- screenshot presets
function applyShot(name) {
  const presets = {
    cover: { scene: 0, found: 5, score: 750, streak: 5, time: 96 },
    observatory: { scene: 1, found: 4, score: 620, streak: 3, time: 88, hint: true, lens: true },
    bakery: { scene: 2, found: 6, score: 940, streak: 6, time: 54 },
    circus: { scene: 5, found: 7, score: 1420, streak: 7, time: 64 },
  };
  const p = presets[name];
  if (!p) return;
  startScene(p.scene, false);
  state.score = p.score;
  state.streak = p.streak;
  state.bestStreak = p.streak;
  state.timeLeft = p.time;
  scene().diffs.slice(0, p.found).forEach((d, i) => {
    state.found.add(d.id);
    state.popAt.set(d.id, performance.now() - 2000 - i);
  });
  if (p.hint) {
    const next = scene().diffs[p.found];
    state.hintId = next.id;
    state.hintUntil = performance.now() + 60000;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.mouse = { x: LEFT_X + 168, y: PANEL_Y + 330 };
    state.lens = true;
  }
  if (p.complete) {
    state.mode = 'complete';
    state.stars[state.scene] = 3;
  }
  state.messageUntil = 0;
}

if (shot) applyShot(shot);
else if (params.get('scene')) startScene(Number(params.get('scene')) || 0, false);
else startScene(0, false);

requestAnimationFrame(frame);
