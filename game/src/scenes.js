// scenes.js — six cut-paper dioramas on the Midnight Post Train route.
// Each scene draws itself twice: once plain, once with a set of variant
// ids switched on. A difference is a designed change (recolor, missing,
// added, moved), listed with its click target so the hunt stays fair.

import {
  rr, paper, disc, ring, tri, star, heart, grad, stripes, dots, bookRow,
  plant, lampGlow, tableLamp, clockFace, cat, mouse, teapot, mug, bunting,
  windowNight, rug, pictureFrame, text,
} from './art-kit.js';

export const PANEL_W = 584;
export const PANEL_H = 500;

function floor(c, y, top, bottom, plank = 'rgba(0,0,0,0.14)') {
  grad(c, 0, y, PANEL_W, PANEL_H - y, top, bottom);
  c.strokeStyle = plank; c.lineWidth = 2;
  for (let x = 40; x < PANEL_W; x += 72) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 18, PANEL_H); c.stroke();
  }
  c.fillStyle = 'rgba(255,255,255,0.10)';
  c.fillRect(0, y, PANEL_W, 5);
}

function shelf(c, x, y, w, col = '#7a4a2b') {
  paper(c, x, y, w, 10, 4, col, 4);
  tri(c, x + 8, y + 10, x + 24, y + 10, x + 8, y + 28, col);
  tri(c, x + w - 8, y + 10, x + w - 24, y + 10, x + w - 8, y + 28, col);
}

function jar(c, x, y, s, fill, lid = '#c94f4f') {
  paper(c, x - 14 * s, y - 34 * s, 28 * s, 36 * s, 7 * s, 'rgba(230,242,248,0.92)', 3);
  paper(c, x - 11 * s, y - 24 * s, 22 * s, 24 * s, 5 * s, fill, 0);
  paper(c, x - 15 * s, y - 42 * s, 30 * s, 10 * s, 4 * s, lid, 2);
}

function candle(c, x, y, s, flame = '#ffb84e') {
  paper(c, x - 7 * s, y - 30 * s, 14 * s, 32 * s, 4 * s, '#fff2d8', 3);
  lampGlow(c, x, y - 40 * s, 44 * s);
  c.beginPath();
  c.ellipse(x, y - 40 * s, 6 * s, 11 * s, 0, 0, Math.PI * 2);
  c.fillStyle = flame; c.fill();
  disc(c, x, y - 37 * s, 3 * s, '#fff3c4', 0);
}

function owl(c, x, y, s, body = '#8a6a4a') {
  disc(c, x, y, 26 * s, body, 4);
  disc(c, x, y + 10 * s, 17 * s, '#e8d3ae', 0);
  tri(c, x - 22 * s, y - 16 * s, x - 8 * s, y - 20 * s, x - 20 * s, y - 36 * s, body);
  tri(c, x + 22 * s, y - 16 * s, x + 8 * s, y - 20 * s, x + 20 * s, y - 36 * s, body);
  disc(c, x - 10 * s, y - 8 * s, 9 * s, '#fff6e0', 0);
  disc(c, x + 10 * s, y - 8 * s, 9 * s, '#fff6e0', 0);
  disc(c, x - 10 * s, y - 8 * s, 4 * s, '#2b2030', 0);
  disc(c, x + 10 * s, y - 8 * s, 4 * s, '#2b2030', 0);
  tri(c, x - 4 * s, y + 1 * s, x + 4 * s, y + 1 * s, x, y + 8 * s, '#f2a03d');
  for (const dy of [8, 16]) for (const dx of [-9, 0, 9])
    disc(c, x + dx * s, y + dy * s, 2.4 * s, '#b08a5e', 0);
}

// ---------------------------------------------------------------- train
function drawTrain(c, v) {
  grad(c, 0, 0, PANEL_W, 380, '#2e6f6a', '#245a58');
  dots(c, 0, 0, PANEL_W, 380, 46, 2.2, 'rgba(255,240,200,0.13)');
  floor(c, 380, '#8a5a33', '#6e4525');
  rug(c, 300, 452, 360, 74, '#a63d50', '#e8b04e');
  // arched window with night hills; the moon jumps sides in the variant
  windowNight(c, 168, 54, 216, 196, v.has('moon') ? 0.26 : 0.72);
  // curtains
  const curt = v.has('curtain') ? '#e8b04e' : '#c94f6a';
  for (const cx of [150, 388]) {
    paper(c, cx, 40, 34, 230, 14, curt, 5);
    stripes(c, cx + 4, 48, 26, 214, ['rgba(255,255,255,0.16)', 'rgba(0,0,0,0.08)'], 9);
    disc(c, cx + 17, 196, 9, '#f2d38a', 2);
  }
  paper(c, 140, 28, 304, 14, 7, '#5b4636', 4);
  // travel poster: sun becomes a moon
  pictureFrame(c, 36, 52, 84, 108, (x, y, w, h) => {
    grad(c, x, y, w, h, '#f7d98a', '#f2a65e');
    if (v.has('poster')) {
      disc(c, x + 58, y + 34, 17, '#fff6e0', 0);
      disc(c, x + 66, y + 28, 14, '#f7c978', 0);
    } else disc(c, x + 58, y + 34, 17, '#fff3c4', 0);
    tri(c, x, y + h, x + 40, y + 58, x + 72, y + h, '#4e7a5e');
    tri(c, x + 34, y + h, x + 66, y + 70, x + w, y + h, '#3a5f4a');
    text(c, 'NORTH', x + w / 2, y + h - 12, 13, '#5b3a2a');
  });
  // clock near midnight
  clockFace(c, 502, 84, 38, 11, v.has('clock') ? 5 : 55);
  // scarf on a hook
  disc(c, 66, 196, 6, '#f2d38a', 2);
  const scarf = v.has('scarf') ? '#3a9a8c' : '#d94f5e';
  paper(c, 48, 200, 34, 96, 12, scarf, 4);
  stripes(c, 52, 252, 26, 40, ['rgba(255,246,224,0.85)', scarf], 11);
  // bunk beds right
  paper(c, 428, 168, 140, 16, 6, '#7a4a2b', 4);
  paper(c, 428, 272, 140, 16, 6, '#7a4a2b', 4);
  paper(c, 436, 140, 124, 30, 12, '#e8eef4', 3);
  paper(c, 436, 244, 124, 30, 12, '#e8eef4', 3);
  paper(c, 480, 146, 80, 24, 10, '#4a7fa5', 3);
  paper(c, 480, 250, 80, 24, 10, v.has('blanket') ? '#7a5ea8' : '#c96f4a', 3);
  paper(c, 442, 146, 34, 20, 8, '#fff6e0', 2);
  paper(c, 442, 250, 34, 20, 8, '#fff6e0', 2);
  for (const lx of [420, 436]) paper(c, lx, 184, 7, 104, 3, '#5b4636', 2);
  for (let i = 0; i < 4; i++) paper(c, 420, 196 + i * 26, 24, 6, 3, '#5b4636', 2);
  // shelf plant
  shelf(c, 452, 318, 112);
  plant(c, 540, 292, 0.85, v.has('pot') ? '#4a7fa5' : '#c96f4a');
  bookRow(c, 460, 318, [[13, 34, '#c94f4f'], [11, 28, '#e8b04e'], [14, 38, '#4e9a6a']]);
  // table with teapot and mug
  paper(c, 176, 356, 196, 14, 6, '#7a4a2b', 4);
  paper(c, 192, 370, 12, 66, 4, '#5b4636', 3);
  paper(c, 344, 370, 12, 66, 4, '#5b4636', 3);
  paper(c, 186, 340, 176, 18, 8, '#fff2d8', 2);
  teapot(c, 248, 322, 1, v.has('teapot') ? '#e07a4e' : '#4a7fa5');
  mug(c, 318, 336, 0.95, v.has('mug') ? '#4e9a6a' : '#c94f4f');
  candle(c, 206, 354, 0.8);
  // suitcase with a sticker
  paper(c, 36, 404, 118, 72, 14, '#a65e3a', 6);
  paper(c, 36, 434, 118, 9, 4, '#7a4a2b', 0);
  paper(c, 82, 404, 12, 72, 4, '#7a4a2b', 0);
  paper(c, 74, 390, 42, 16, 8, '#7a4a2b', 3);
  if (v.has('sticker')) heart(c, 122, 424, 11, '#f2d38a');
  else star(c, 122, 424, 13, '#f2d38a');
  disc(c, 58, 424, 9, '#7fc4b8', 0);
  // garland of paper stars + wall trim + sleeping passenger in top bunk
  c.strokeStyle = 'rgba(255,240,200,0.55)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, 18);
  c.quadraticCurveTo(292, 52, 584, 18); c.stroke();
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const gx = t * 584;
    const gy = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 52 + t * t * 18;
    star(c, gx, gy + 10, 7, i % 2 ? '#f2d38a' : '#f28ab0', 5);
  }
  c.fillStyle = 'rgba(255,240,200,0.20)';
  c.fillRect(0, 368, PANEL_W, 6);
  disc(c, 462, 148, 15, '#f2c49a', 3);
  c.beginPath(); c.arc(462, 144, 15, Math.PI * 0.95, Math.PI * 2.05);
  c.fillStyle = '#43302a'; c.fill();
  text(c, 'z', 486, 128, 17, '#cfc4e8');
  text(c, 'z', 498, 112, 13, '#cfc4e8');
  // books + steam on the table, hat on a hook
  bookRow(c, 282, 356, [[11, 26, '#7a5ea8'], [10, 21, '#c94f6a']]);
  c.strokeStyle = 'rgba(255,246,224,0.75)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const sx of [240, 256]) {
    c.beginPath(); c.moveTo(sx, 296);
    c.quadraticCurveTo(sx - 6, 282, sx + 2, 270); c.stroke();
  }
  disc(c, 128, 214, 6, '#f2d38a', 2);
  paper(c, 104, 222, 50, 9, 4, '#7a5ea8', 3);
  paper(c, 114, 196, 30, 28, 8, '#7a5ea8', 3);
  paper(c, 114, 216, 30, 7, 3, '#f2d38a', 0);
  // cat with (or without) a bow
  cat(c, 452, 424, 1.05);
  if (!v.has('bow')) {
    tri(c, 452, 372, 432, 360, 432, 384, '#d94f6a');
    tri(c, 452, 372, 472, 360, 472, 384, '#d94f6a');
    disc(c, 452, 372, 6, '#a63d50', 0);
  }
  if (v.has('mouse')) mouse(c, 338, 468, 0.9);
  tableLamp(c, 96, 356, v.has('shade') ? '#7fc4b8' : '#f2b04e');
  paper(c, 60, 356, 72, 12, 5, '#7a4a2b', 3);
}

// ----------------------------------------------------------- observatory
function drawObservatory(c, v) {
  grad(c, 0, 0, PANEL_W, 384, '#23264d', '#1a1d3d');
  dots(c, 0, 0, PANEL_W, 384, 52, 2, 'rgba(255,240,200,0.10)');
  floor(c, 384, '#4a3a5e', '#382c4a');
  rug(c, 292, 456, 380, 76, '#2e4a7a', '#e8b04e');
  // dome slit with sky
  c.save();
  c.beginPath(); c.arc(292, 210, 196, Math.PI, 0); c.closePath(); c.clip();
  grad(c, 96, 14, 392, 200, '#141c3d', '#2a3a6e');
  const skyStars = [[150, 70], [210, 44], [300, 60], [380, 40], [440, 84], [250, 110], [350, 120], [180, 140], [420, 150]];
  skyStars.forEach(([x, y], i) => {
    if (v.has('star') && i === 2) return;
    star(c, x, y, i % 3 === 0 ? 8 : 5, '#ffe9b0', 4);
  });
  disc(c, v.has('planet') ? 168 : 412, 66, 21, '#e8a0b8', 0);
  c.strokeStyle = '#f2d38a'; c.lineWidth = 5;
  c.beginPath(); c.ellipse(v.has('planet') ? 168 : 412, 66, 36, 11, -0.35, 0, Math.PI * 2); c.stroke();
  disc(c, 292, 96, 26, '#f7e7b8', 0);
  disc(c, 304, 88, 22, '#1d2950', 0);
  c.restore();
  c.strokeStyle = '#8a7ab8'; c.lineWidth = 10;
  c.beginPath(); c.arc(292, 210, 196, Math.PI, 0); c.stroke();
  for (let i = 1; i < 6; i++) {
    const a = Math.PI + (i * Math.PI) / 6;
    c.strokeStyle = 'rgba(138,122,184,0.55)'; c.lineWidth = 5;
    c.beginPath();
    c.moveTo(292 + Math.cos(a) * 120, 210 + Math.sin(a) * 120);
    c.lineTo(292 + Math.cos(a) * 196, 210 + Math.sin(a) * 196);
    c.stroke();
  }
  // telescope aimed at the slit
  c.save();
  c.translate(300, 330); c.rotate(-0.62);
  paper(c, -16, -128, 34, 132, 14, v.has('scope') ? '#c94f4f' : '#c9973f', 5);
  paper(c, -20, -140, 42, 20, 8, '#8a6a2a', 3);
  disc(c, 1, -130, 12, '#bfe3f2', 0);
  paper(c, -8, -60, 18, 14, 4, '#8a6a2a', 2);
  c.restore();
  disc(c, 300, 336, 15, '#5b4636', 4);
  for (const [dx, dy] of [[-52, 96], [0, 104], [54, 96]]) {
    c.strokeStyle = '#5b4636'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(300, 340); c.lineTo(300 + dx, 340 + dy); c.stroke();
  }
  // chalkboard of equations
  paper(c, 28, 120, 132, 104, 8, '#2e4a44', 5);
  paper(c, 22, 114, 144, 10, 5, '#7a4a2b', 3);
  text(c, 'E = mc²', 94, 150, 21, '#e8f4ec');
  text(c, v.has('chalk') ? 'π ≈ 3.15' : 'π ≈ 3.14', 94, 182, 19, '#ffe9b0');
  star(c, 132, 204, 9, '#e8f4ec', 4);
  c.strokeStyle = 'rgba(232,244,236,0.7)'; c.lineWidth = 2.5;
  c.beginPath(); c.arc(58, 202, 15, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(58, 202, 24, 8, -0.4, 0, Math.PI * 2); c.stroke();
  // star chart scroll
  pictureFrame(c, 436, 116, 118, 96, (x, y, w, h) => {
    grad(c, x, y, w, h, '#f4e6c4', '#ecd9ae');
    const pts = [[20, 66], [44, 40], [70, 52], [92, 24]];
    c.strokeStyle = '#7a5ea8'; c.lineWidth = 2.5; c.setLineDash([5, 4]);
    c.beginPath();
    pts.forEach(([px, py], i) => i === 0 ? c.moveTo(x + px, y + py) : c.lineTo(x + px, y + py));
    c.stroke(); c.setLineDash([]);
    pts.forEach(([px, py], i) => {
      if (v.has('chart') && i === 1) disc(c, x + px, y + py, 7, '#c94f4f', 0);
      else star(c, x + px, y + py, 8, '#7a5ea8', 4);
    });
    text(c, 'LYRA', x + w / 2, y + h - 13, 13, '#7a5ea8');
  });
  // desk with globe, candles, books
  paper(c, 36, 356, 196, 14, 6, '#5b4636', 4);
  paper(c, 52, 370, 12, 62, 4, '#453326', 3);
  paper(c, 204, 370, 12, 62, 4, '#453326', 3);
  disc(c, 92, 306, 34, '#4a90b8', 5);
  disc(c, 80, 292, 13, '#5ea86a', 0);
  disc(c, 104, 316, 11, '#5ea86a', 0);
  disc(c, 108, 290, 8, '#7fc48f', 0);
  if (!v.has('globe')) disc(c, 76, 322, 8, '#5ea86a', 0);
  c.strokeStyle = '#c9973f'; c.lineWidth = 5;
  c.beginPath(); c.arc(92, 306, 42, 0.5, 2.4); c.stroke();
  paper(c, 84, 344, 18, 12, 4, '#5b4636', 2);
  candle(c, 156, 356, 0.95);
  candle(c, 186, 356, 0.75, v.has('flame') ? '#7fc4e8' : '#ffb84e');
  bookRow(c, 118, 356, [[12, 30, '#7a5ea8'], [10, 24, '#c94f6a']]);
  // shelf + owl
  shelf(c, 420, 300, 140);
  owl(c, 470, 262, 1, v.has('owl') ? '#6a7a9a' : '#8a6a4a');
  jar(c, 528, 300, 0.9, '#7a5ea8');
  bookRow(c, 424, 300, [[12, 36, '#4a7fa5'], [11, 30, '#e8b04e']]);
  // armchair + cat asleep
  paper(c, 428, 392, 116, 62, 20, '#5e4a7a', 5);
  paper(c, 418, 372, 30, 66, 14, '#6e5a8a', 4);
  paper(c, 524, 372, 30, 66, 14, '#6e5a8a', 4);
  paper(c, 446, 420, 80, 26, 12, '#e8b04e', 3);
  cat(c, 486, 402, 0.8, '#5a5a72', '#43435c');
  if (!v.has('hat')) {
    tri(c, 486, 338, 462, 366, 510, 366, '#7a5ea8');
    paper(c, 456, 362, 60, 9, 4, '#5e4a7a', 2);
    star(c, 486, 352, 7, '#ffe9b0', 4);
  }
  // hanging planet mobile
  c.strokeStyle = 'rgba(240,230,200,0.6)'; c.lineWidth = 2;
  for (const [x, len] of [[70, 54], [118, 84], [500, 64]]) {
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, len); c.stroke();
  }
  disc(c, 70, 66, 13, '#e07a4e', 3);
  disc(c, 118, 96, 10, v.has('mobile') ? '#4e9a6a' : '#e8a0b8', 3);
  star(c, 500, 78, 13, '#f2d38a', 5);
  if (v.has('mouse')) mouse(c, 356, 470, 0.9);
}

// ---------------------------------------------------------------- bakery
function drawBakery(c, v) {
  grad(c, 0, 0, PANEL_W, 384, '#f7e3c2', '#f2d3a8');
  stripes(c, 0, 0, PANEL_W, 384, ['rgba(255,255,255,0.20)', 'rgba(214,164,110,0.12)'], 34);
  floor(c, 384, '#b07a4e', '#96643e');
  rug(c, 292, 458, 370, 72, '#c96f4a', '#fff2d8');
  bunting(c, 16, 26, 292, 8, 44, ['#c94f6a', '#e8b04e', '#4e9a6a', '#4a7fa5'], 8);
  bunting(c, 292, 8, 568, 26, 44, ['#4a7fa5', '#c94f6a', '#e8b04e', '#4e9a6a'], 8);
  // arched dawn window with cat silhouette
  paper(c, 404, 66, 140, 168, 60, '#8a5a33', 6);
  c.save(); rr(c, 416, 78, 116, 144, 50); c.clip();
  grad(c, 416, 78, 116, 144, '#f9c784', '#f28a6a');
  disc(c, v.has('sun') ? 452 : 496, 140, 26, '#fff3c4', 0);
  tri(c, 416, 222, 466, 168, 510, 222, '#a65e6a');
  tri(c, 462, 222, 506, 182, 532, 222, '#8a4a5e');
  c.restore();
  cat(c, 474, 196, 0.62, '#43302a', '#43302a');
  plant(c, 428, 252, 0.8);
  // bread shelves
  for (const sy of [128, 204]) {
    shelf(c, 34, sy + 44, 300, '#8a5a33');
  }
  const loaf = (x, y, s, col) => {
    c.beginPath(); c.ellipse(x, y, 30 * s, 17 * s, 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
    c.strokeStyle = 'rgba(255,240,210,0.8)'; c.lineWidth = 3;
    for (const dx of [-14, 0, 14]) {
      c.beginPath(); c.moveTo(x + dx * s - 5, y - 9 * s); c.lineTo(x + dx * s + 5, y - 3 * s); c.stroke();
    }
  };
  loaf(84, 156, 1, '#d99a4e');
  loaf(160, 156, 0.92, v.has('loaf') ? '#8a5a33' : '#e0aa5e');
  loaf(232, 156, 1, '#d99a4e');
  if (!v.has('pretzel')) {
    ring(c, 304, 152, 17, '#b07a3e', 9);
    c.strokeStyle = '#b07a3e'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(292, 140); c.lineTo(316, 164); c.stroke();
    c.beginPath(); c.moveTo(316, 140); c.lineTo(292, 164); c.stroke();
    for (const [dx, dy] of [[-8, -10], [9, -6], [0, 10]]) disc(c, 304 + dx, 152 + dy, 2, '#fff2d8', 0);
  }
  // croissants + rolls row
  for (let i = 0; i < 4; i++) {
    const x = 70 + i * 62;
    c.beginPath(); c.ellipse(x, 232, 24, 13, 0, 0, Math.PI * 2);
    c.fillStyle = i === 2 && v.has('roll') ? '#c94f6a' : '#e8b06a'; c.fill();
    c.strokeStyle = 'rgba(160,100,50,0.65)'; c.lineWidth = 3;
    for (const dx of [-12, 0, 12]) {
      c.beginPath(); c.arc(x + dx, 232, 8, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    }
  }
  jar(c, 316, 248, 1, '#e8a0b8');
  // chalk menu
  paper(c, 356, 84, 44, 0, 0, '#000', 0);
  // counter with cake stand
  paper(c, 40, 360, 380, 18, 7, '#8a5a33', 5);
  paper(c, 56, 378, 348, 86, 8, '#a65e3a', 4);
  stripes(c, 56, 378, 348, 86, ['rgba(255,255,255,0.08)', 'rgba(0,0,0,0.06)'], 30);
  for (let i = 0; i < 3; i++) paper(c, 84 + i * 112, 396, 84, 48, 8, 'rgba(255,242,216,0.28)', 2);
  // cake on stand
  paper(c, 128, 344, 10, 18, 4, '#c9973f', 2);
  c.beginPath(); c.ellipse(133, 344, 52, 10, 0, 0, Math.PI * 2); c.fillStyle = '#e8eef4'; c.fill();
  paper(c, 94, 306, 78, 38, 10, v.has('cake') ? '#7fc4b8' : '#f2a0b8', 4);
  paper(c, 94, 306, 78, 14, 7, '#fff6e0', 0);
  for (const dx of [-26, 0, 26]) {
    disc(c, 133 + dx, 300, 8, '#c94f4f', 2);
    c.strokeStyle = '#4e7a3e'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(133 + dx, 294); c.quadraticCurveTo(138 + dx, 284, 144 + dx, 286); c.stroke();
  }
  // cupcakes
  for (let i = 0; i < 3; i++) {
    const x = 224 + i * 52;
    tri(c, x - 17, 330, x + 17, 330, x + 11, 358, ['#4a7fa5', '#e8b04e', '#4e9a6a'][i]);
    tri(c, x - 17, 330, x + 17, 330, x - 11, 358, ['#4a7fa5', '#e8b04e', '#4e9a6a'][i]);
    disc(c, x, 324, 17, ['#fff2d8', '#f2a0b8', '#a8d8c8'][i], 3);
    disc(c, x, 310, 6, '#c94f4f', 2);
  }
  if (v.has('candle')) candle(c, 388, 360, 0.9);
  else jar(c, 388, 360, 1, '#f2b04e');
  // oven right with fire glow
  paper(c, 448, 330, 118, 134, 14, '#6e4a3a', 6);
  paper(c, 466, 356, 82, 66, 30, '#2b2030', 3);
  lampGlow(c, 507, 396, 62, 'rgba(255,150,70,');
  for (const [dx, s, col] of [[-20, 1, '#f28a3d'], [0, 1.25, '#ffb84e'], [20, 0.9, '#f28a3d']]) {
    c.beginPath();
    c.ellipse(507 + dx, 404, 11 * s, 20 * s, 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
  }
  paper(c, 466, 436, 82, 8, 4, '#453326', 2);
  clockFace(c, 507, 300, 27, 6, v.has('clock') ? 30 : 5);
  // hanging sign + flowers
  paper(c, 356, 262, 84, 40, 10, '#7a4a2b', 4);
  text(c, v.has('sign') ? 'CLOSED' : 'OPEN', 398, 283, 19, '#ffe9b0');
  plant(c, 96, 330, 0.75, '#4a7fa5', '#5ea86a');
  for (const [dx, dy] of [[-12, -46], [10, -52], [0, -38]]) disc(c, 96 + dx, 330 + dy, 6, '#f28ab0', 0);
  if (v.has('mouse')) mouse(c, 470, 478, 0.85);
  mug(c, 330, 344, 0.85, '#4a7fa5');
}

// ------------------------------------------------------------ lighthouse
function drawLighthouse(c, v) {
  grad(c, 0, 0, PANEL_W, 384, '#3a5a6e', '#2e4a5e');
  stripes(c, 0, 0, PANEL_W, 384, ['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.05)'], 58);
  floor(c, 384, '#6e5138', '#59402c');
  rug(c, 292, 458, 360, 72, '#2e6f6a', '#f2d38a');
  // big round porthole to the sea
  disc(c, 150, 150, 104, '#c9973f', 6);
  c.save();
  c.beginPath(); c.arc(150, 150, 92, 0, Math.PI * 2); c.clip();
  grad(c, 58, 58, 184, 184, '#f2a65e', '#7a5ea8');
  disc(c, 196, 116, 24, '#fff3c4', 0);
  grad(c, 58, 168, 184, 74, '#3a7a9a', '#2a5a7a');
  c.strokeStyle = 'rgba(255,246,224,0.85)'; c.lineWidth = 3.5; c.lineCap = 'round';
  for (const [wy, off] of [[186, 0], [206, 26], [226, 8]]) {
    c.beginPath();
    for (let x = 66; x < 234; x += 16) c.arc(x + off, wy, 8, Math.PI, 0);
    c.stroke();
  }
  // little boat; sail color flips
  tri(c, 104, 178, 104, 140, 132, 178, v.has('sail') ? '#c94f4f' : '#fff6e0');
  tri(c, 100, 178, 100, 150, 82, 178, '#e8d3ae');
  paper(c, 78, 178, 62, 12, 5, '#7a4a2b', 2);
  if (!v.has('gull')) {
    c.strokeStyle = '#fff6e0'; c.lineWidth = 4;
    c.beginPath(); c.arc(96, 96, 13, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.beginPath(); c.arc(122, 96, 13, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  c.restore();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    disc(c, 150 + Math.cos(a) * 98, 150 + Math.sin(a) * 98, 4.5, '#8a6a2a', 0);
  }
  // the great lamp on its pedestal
  paper(c, 396, 330, 120, 16, 6, '#5b4636', 4);
  paper(c, 438, 346, 36, 92, 6, '#453326', 3);
  lampGlow(c, 456, 238, 128);
  paper(c, 404, 182, 104, 112, 16, 'rgba(255,236,180,0.30)', 4);
  disc(c, 456, 238, 40, '#ffe9b0', 3);
  disc(c, 456, 238, 26, '#fff6d8', 0);
  for (const dx of [-34, -17, 0, 17, 34]) {
    c.strokeStyle = 'rgba(160,110,50,0.8)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(456 + dx, 188); c.lineTo(456 + dx, 288); c.stroke();
  }
  tri(c, 396, 186, 516, 186, 456, 132, v.has('roof') ? '#2e6f6a' : '#c94f4f');
  disc(c, 456, 128, 9, '#c9973f', 2);
  paper(c, 400, 292, 112, 12, 5, '#8a6a2a', 3);
  // spiral stair hint left
  for (let i = 0; i < 5; i++)
    paper(c, 26 + i * 8, 452 - i * 34, 96 - i * 6, 13, 5, i % 2 ? '#7a5a3a' : '#8a6a44', 3);
  paper(c, 30, 300, 9, 160, 4, '#5b4636', 2);
  // keeper's desk: logbook, kettle, mug
  paper(c, 170, 356, 190, 14, 6, '#7a4a2b', 4);
  paper(c, 186, 370, 12, 62, 4, '#5b4636', 3);
  paper(c, 332, 370, 12, 62, 4, '#5b4636', 3);
  paper(c, 196, 322, 76, 36, 6, '#fff6e0', 3);
  paper(c, 232, 322, 5, 36, 2, '#d9c9a8', 0);
  c.strokeStyle = '#9a8a6e'; c.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(204, 332 + i * 9); c.lineTo(226, 332 + i * 9); c.stroke();
    c.beginPath(); c.moveTo(244, 332 + i * 9); c.lineTo(264, 332 + i * 9); c.stroke();
  }
  if (v.has('ink')) disc(c, 254, 340, 8, '#2b3a6e', 0);
  teapot(c, 316, 334, 0.85, '#8a8f9a');
  mug(c, 282, 344, 0.8, '#2e6f6a');
  candle(c, 188, 356, 0.8);
  // sea chart + compass
  pictureFrame(c, 286, 70, 108, 84, (x, y, w, h) => {
    grad(c, x, y, w, h, '#e8dcc0', '#dcc9a0');
    c.strokeStyle = '#7ab8c9'; c.lineWidth = 9;
    c.beginPath(); c.moveTo(x, y + 58);
    c.quadraticCurveTo(x + 40, y + 34, x + 66, y + 52);
    c.quadraticCurveTo(x + 88, y + 66, x + w, y + 48); c.stroke();
    star(c, x + 84, y + 24, 11, '#c94f4f', 4);
    text(c, 'X', x + 30, y + 26, 18, '#a63d50');
    if (!v.has('chart')) disc(c, x + 52, y + 70, 6, '#7a4a2b', 0);
  });
  disc(c, 540, 96, 30, '#c9973f', 4);
  disc(c, 540, 96, 23, '#fff6e0', 0);
  const na = v.has('compass') ? Math.PI * 0.75 : -Math.PI / 2;
  tri(c, 540 + Math.cos(na) * 19, 96 + Math.sin(na) * 19,
    540 + Math.cos(na + 2.6) * 8, 96 + Math.sin(na + 2.6) * 8,
    540 + Math.cos(na - 2.6) * 8, 96 + Math.sin(na - 2.6) * 8, '#c94f4f');
  text(c, 'N', 540, 66, 14, '#5b4636');
  // oil cans, boots, rope coil
  for (const [x, col] of [[486, '#c94f4f'], [524, '#4a7fa5']]) {
    paper(c, x - 15, 412, 30, 44, 8, col, 4);
    paper(c, x - 6, 400, 12, 14, 4, '#5b4636', 2);
    disc(c, x, 434, 8, 'rgba(255,246,224,0.85)', 0);
  }
  if (v.has('can')) {
    paper(c, 448 - 15, 412, 30, 44, 8, '#e8b04e', 4);
    paper(c, 448 - 6, 400, 12, 14, 4, '#5b4636', 2);
  }
  for (const bx of [150, 188]) {
    paper(c, bx, 412, 24, 42, 6, v.has('boots') ? '#c94f4f' : '#e8b04e', 3);
    paper(c, bx, 442, 38, 14, 6, v.has('boots') ? '#c94f4f' : '#e8b04e', 3);
  }
  ring(c, 300, 452, 26, '#c9a86a', 8);
  ring(c, 300, 452, 15, '#b8955a', 7);
  cat(c, 392, 452, 0.85, '#e8e4da', '#c9c2b2');
  if (v.has('mouse')) mouse(c, 120, 478, 0.85);
  plant(c, 548, 356, 0.8, '#2e6f6a');
}

// -------------------------------------------------------------- library
function drawLibrary(c, v) {
  grad(c, 0, 0, PANEL_W, 384, '#4a3428', '#3d2b20');
  floor(c, 384, '#6e4a2e', '#59402a');
  // compass-rose rug
  rug(c, 292, 458, 400, 78, '#7a3a4a', '#e8b04e');
  star(c, 292, 458, 26, 'rgba(242,211,138,0.85)', 8);
  // tall bookshelves both sides
  const shelfUnit = (x, flip) => {
    paper(c, x, 36, 150, 348, 10, '#5b3a26', 6);
    const rows = [
      [[14, 52, '#c94f4f'], [12, 44, '#e8b04e'], [15, 56, '#4e9a6a'], [11, 42, '#4a7fa5'], [13, 50, '#7a5ea8'], [12, 46, '#c96f4a'], [14, 54, '#2e6f6a'], [11, 44, '#a63d50']],
      [[12, 46, '#4a7fa5'], [14, 54, '#c96f4a'], [11, 42, '#7a5ea8'], [15, 56, '#c94f4f'], [12, 48, '#e8b04e'], [13, 50, '#4e9a6a'], [11, 44, '#a63d50'], [14, 52, '#2e6f6a']],
      [[13, 50, '#e8b04e'], [11, 44, '#2e6f6a'], [14, 54, '#a63d50'], [12, 46, '#4e9a6a'], [15, 56, '#4a7fa5'], [11, 42, '#c94f4f'], [13, 50, '#7a5ea8'], [12, 48, '#c96f4a']],
    ];
    rows.forEach((books, ri) => {
      const y = 118 + ri * 92;
      bookRow(c, x + 12, y, flip ? [...books].reverse() : books);
      paper(c, x + 6, y, 138, 10, 4, '#6e4a2e', 3);
    });
    // bottom row: scrolls in a bin
    paper(c, x + 16, 336, 54, 42, 8, '#8a6a44', 3);
    for (let i = 0; i < 3; i++) {
      paper(c, x + 24 + i * 16, 306 - (i % 2) * 8, 11, 44, 5, '#f4e6c4', 2);
      disc(c, x + 29 + i * 16, 306 - (i % 2) * 8, 5, '#e0cda0', 0);
    }
  };
  shelfUnit(18, false);
  shelfUnit(416, true);
  // variant: one book pulled out / leaning on left shelf
  if (v.has('book')) {
    c.save(); c.translate(96, 118); c.rotate(0.5);
    paper(c, -7, -54, 14, 54, 2, '#f2d38a', 3);
    c.restore();
  }
  // framed world map center
  pictureFrame(c, 202, 52, 180, 122, (x, y, w, h) => {
    grad(c, x, y, w, h, '#cfe0d8', '#b8d0c4');
    disc(c, x + 44, y + 44, 26, '#7ab87a', 0);
    disc(c, x + 66, y + 78, 18, '#5ea86a', 0);
    disc(c, x + 118, y + 40, 30, '#7ab87a', 0);
    disc(c, x + 132, y + 84, 16, '#5ea86a', 0);
    if (!v.has('island')) disc(c, x + 92, y + 96, 10, '#e8b04e', 0);
    c.strokeStyle = '#c94f4f'; c.lineWidth = 2.5; c.setLineDash([6, 5]);
    c.beginPath(); c.moveTo(x + 44, y + 44);
    c.quadraticCurveTo(x + 90, y + 10, x + 132, y + 84); c.stroke();
    c.setLineDash([]);
    text(c, '✕', x + 132, y + 84, 16, '#c94f4f');
  });
  // rolling ladder
  c.save(); c.translate(392, 384); c.rotate(0.16);
  paper(c, -34, -300, 9, 300, 4, '#8a5a33', 3);
  paper(c, 26, -300, 9, 300, 4, '#8a5a33', 3);
  for (let i = 0; i < 8; i++) paper(c, -34, -282 + i * 38, 69, 8, 4, '#a66e3e', 2);
  c.restore();
  disc(c, 356, 392, 11, '#5b4636', 3);
  disc(c, 428, 392, 11, '#5b4636', 3);
  // reading desk: open atlas, candle, spectacles
  paper(c, 196, 356, 192, 14, 6, '#5b3a26', 4);
  paper(c, 212, 370, 12, 62, 4, '#453326', 3);
  paper(c, 360, 370, 12, 62, 4, '#453326', 3);
  paper(c, 238, 316, 108, 42, 8, '#f4e6c4', 4);
  paper(c, 289, 316, 5, 42, 2, '#d9c9a8', 0);
  disc(c, 264, 336, 13, '#a8c8a8', 0);
  disc(c, 320, 334, 11, '#a8c8a8', 0);
  if (v.has('atlas')) star(c, 320, 334, 9, '#c94f4f', 4);
  candle(c, 216, 356, 0.95);
  candle(c, 368, 356, 0.8, v.has('flame') ? '#b8e8a0' : '#ffb84e');
  ring(c, 252, 300, 11, '#c9973f', 3);
  ring(c, 280, 300, 11, '#c9973f', 3);
  c.strokeStyle = '#c9973f'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(263, 300); c.lineTo(269, 300); c.stroke();
  // globe on stand left of desk
  disc(c, 196, 262, 30, '#4a90b8', 5);
  disc(c, 184, 250, 11, '#5ea86a', 0);
  disc(c, 208, 272, 10, '#5ea86a', 0);
  if (!v.has('globe')) disc(c, 210, 248, 7, '#7fc48f', 0);
  paper(c, 188, 292, 16, 26, 4, '#5b4636', 2);
  // armchair + owl on shelf edge
  paper(c, 52, 402, 104, 58, 20, '#7a3a4a', 5);
  paper(c, 42, 382, 28, 62, 14, '#8a4656', 4);
  paper(c, 138, 382, 28, 62, 14, '#8a4656', 4);
  paper(c, 70, 428, 68, 24, 12, v.has('cushion') ? '#2e6f6a' : '#e8b04e', 3);
  cat(c, 104, 410, 0.75, '#43302a', '#2e2018');
  owl(c, 492, 306, 0.9);
  if (!v.has('owlhat')) {
    paper(c, 470, 268, 44, 8, 4, '#2b2030', 2);
    paper(c, 478, 244, 28, 26, 5, '#2b2030', 3);
    paper(c, 478, 262, 28, 7, 3, '#c94f4f', 0);
  }
  // hanging lanterns
  for (const [x, len, col] of [[196, 40, '#e8b04e'], [388, 58, '#c94f6a']]) {
    c.strokeStyle = 'rgba(240,220,180,0.6)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, len); c.stroke();
    lampGlow(c, x, len + 18, 56);
    paper(c, x - 15, len, 30, 36, 12, col, 3);
    paper(c, x - 15, len + 14, 30, 5, 2, 'rgba(255,246,224,0.8)', 0);
  }
  if (v.has('lantern')) disc(c, 388, 76, 9, '#fff6d8', 0);
  clockFace(c, 292, 214, 30, 9, v.has('clock') ? 45 : 15);
  if (v.has('mouse')) mouse(c, 470, 472, 0.85);
  plant(c, 540, 430, 0.9, '#7a3a4a');
}

// ---------------------------------------------------------------- circus
function drawCircus(c, v) {
  grad(c, 0, 0, PANEL_W, 400, '#5e2a4a', '#47203a');
  // tent stripes radiating
  c.save();
  c.beginPath(); c.rect(0, 0, PANEL_W, 400); c.clip();
  for (let i = 0; i < 12; i++) {
    if (i % 2 === 0) continue;
    c.fillStyle = 'rgba(247,227,194,0.14)';
    c.beginPath();
    c.moveTo(292, -40);
    c.lineTo(i * 56 - 30, 400);
    c.lineTo(i * 56 + 26, 400);
    c.closePath(); c.fill();
  }
  c.restore();
  floor(c, 400, '#c9a86a', '#a8885a');
  // sawdust ring
  c.beginPath(); c.ellipse(292, 446, 238, 52, 0, 0, Math.PI * 2);
  c.fillStyle = '#e8cf9a'; c.fill();
  c.beginPath(); c.ellipse(292, 446, 238, 52, 0, 0, Math.PI * 2);
  c.strokeStyle = '#c94f4f'; c.lineWidth = 7; c.stroke();
  star(c, 292, 446, 30, 'rgba(201,79,79,0.55)', 5);
  bunting(c, 10, 34, 292, 12, 52, ['#f2d38a', '#c94f6a', '#4a7fa5', '#4e9a6a'], 9);
  bunting(c, 292, 12, 574, 34, 52, ['#4e9a6a', '#f2d38a', '#c94f6a', '#4a7fa5'], 9);
  // trapeze artist silhouette on a swing
  c.strokeStyle = 'rgba(255,246,224,0.85)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(150, 60); c.lineTo(128, 168); c.stroke();
  c.beginPath(); c.moveTo(214, 60); c.lineTo(196, 168); c.stroke();
  paper(c, 118, 166, 88, 9, 4, '#c9973f', 3);
  disc(c, 162, 122, 15, '#f2c49a', 3);
  paper(c, 148, 136, 28, 36, 12, v.has('costume') ? '#2e9a8c' : '#c94f6a', 3);
  c.strokeStyle = '#f2c49a'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(152, 142); c.lineTo(132, 118); c.stroke();
  c.beginPath(); c.moveTo(174, 142); c.lineTo(194, 118); c.stroke();
  c.strokeStyle = v.has('costume') ? '#2e9a8c' : '#c94f6a'; c.lineWidth = 10;
  c.beginPath(); c.moveTo(156, 170); c.lineTo(146, 200); c.stroke();
  c.beginPath(); c.moveTo(170, 170); c.lineTo(188, 196); c.stroke();
  disc(c, 162, 104, 10, '#43302a', 2);
  star(c, 162, 92, 8, '#f2d38a', 5);
  // elephant balancing on a drum
  paper(c, 408, 392, 104, 56, 10, '#c94f4f', 5);
  stripes(c, 408, 392, 104, 56, ['rgba(255,246,224,0.85)', '#c94f4f'], 20);
  c.beginPath(); c.ellipse(460, 392, 52, 12, 0, 0, Math.PI * 2);
  c.fillStyle = '#f7e3c2'; c.fill();
  const skin = '#9aa8c4';
  c.beginPath(); c.ellipse(452, 316, 62, 44, 0, 0, Math.PI * 2);
  c.fillStyle = skin; c.fill();
  disc(c, 512, 300, 34, skin, 4);
  disc(c, 492, 296, 24, '#7e8fb0', 3);
  disc(c, 492, 296, 15, '#f2c6d4', 0);
  c.strokeStyle = skin; c.lineWidth = 17; c.lineCap = 'round';
  c.beginPath(); c.moveTo(540, 312);
  c.quadraticCurveTo(562, 348, v.has('trunk') ? 522 : 548, v.has('trunk') ? 330 : 372);
  c.stroke();
  disc(c, 522, 292, 4.5, '#2b2030', 0);
  for (const lx of [416, 446, 478]) paper(c, lx, 348, 22, 46, 9, skin, 3);
  paper(c, 420, 272, 64, 30, 12, v.has('blanket') ? '#2e9a8c' : '#e8b04e', 3);
  dots(c, 424, 276, 56, 22, 16, 3.4, 'rgba(255,246,224,0.9)');
  if (!v.has('hat')) {
    paper(c, 494, 258, 40, 8, 4, '#2b2030', 2);
    paper(c, 502, 232, 24, 28, 5, '#2b2030', 3);
    paper(c, 502, 252, 24, 7, 3, '#c94f4f', 0);
  }
  // juggler with balls in the air
  disc(c, 292, 330, 17, '#f2c49a', 3);
  paper(c, 274, 346, 36, 52, 14, '#4a7fa5', 4);
  stripes(c, 274, 346, 36, 52, ['rgba(255,246,224,0.8)', '#4a7fa5'], 12);
  paper(c, 276, 398, 14, 44, 6, '#43302a', 3);
  paper(c, 296, 398, 14, 44, 6, '#43302a', 3);
  c.strokeStyle = '#f2c49a'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(278, 356); c.lineTo(244, 330); c.stroke();
  c.beginPath(); c.moveTo(308, 356); c.lineTo(342, 330); c.stroke();
  tri(c, 292, 296, 272, 318, 312, 318, '#e8b04e');
  disc(c, 292, 294, 7, '#c94f4f', 2);
  const balls = [[238, 306, '#c94f4f'], [262, 262, '#e8b04e'], [292, 242, '#4e9a6a'], [324, 262, '#4a7fa5'], [350, 306, '#c94f6a']];
  balls.forEach(([x, y, col], i) => {
    if (v.has('ball') && i === 2) return;
    disc(c, x, y, 13, col, 3);
    disc(c, x - 4, y - 4, 4, 'rgba(255,255,255,0.65)', 0);
  });
  // popcorn cart
  paper(c, 52, 356, 104, 74, 12, '#c94f4f', 5);
  stripes(c, 52, 356, 104, 74, ['rgba(255,246,224,0.9)', '#c94f4f'], 18);
  paper(c, 44, 316, 120, 16, 8, '#e8b04e', 4);
  paper(c, 60, 332, 88, 26, 8, 'rgba(230,242,248,0.9)', 2);
  for (let i = 0; i < 7; i++)
    disc(c, 72 + i * 12, 340 - (i % 2) * 7, 8, v.has('popcorn') && i === 3 ? '#f2a0b8' : '#fff2d8', 1);
  disc(c, 72, 442, 17, '#43302a', 3);
  disc(c, 136, 442, 17, '#43302a', 3);
  disc(c, 72, 442, 7, '#c9973f', 0);
  disc(c, 136, 442, 7, '#c9973f', 0);
  text(c, 'POP!', 104, 396, 21, '#7a2a3a');
  // balloons bunch
  const balloons = [[520, 120, '#c94f6a'], [552, 96, '#4a7fa5'], [496, 92, '#e8b04e'], [536, 152, '#4e9a6a']];
  c.strokeStyle = 'rgba(255,246,224,0.7)'; c.lineWidth = 2;
  balloons.forEach(([x, y, col], i) => {
    if (v.has('balloon') && i === 1) return;
    c.beginPath(); c.moveTo(524, 236);
    c.quadraticCurveTo(x, (y + 236) / 2, x, y + 30); c.stroke();
    c.beginPath(); c.ellipse(x, y, 24, 30, 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
    disc(c, x - 8, y - 10, 6, 'rgba(255,255,255,0.55)', 0);
  });
  // string lights
  c.strokeStyle = 'rgba(40,24,40,0.8)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(0, 96);
  c.quadraticCurveTo(292, 168, 584, 96); c.stroke();
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = t * 584;
    const y = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 168 + t * t * 96;
    const cols = ['#f2d38a', '#f28ab0', '#7fc4e8', '#a8e8a0'];
    lampGlow(c, x, y + 12, 30);
    disc(c, x, y + 12, 7, v.has('bulb') && i === 6 ? '#2b2030' : cols[i % 4], 1);
  }
  if (v.has('mouse')) mouse(c, 196, 472, 0.9);
  cat(c, 196, 420, 0.8, '#43302a', '#2e2018');
  if (!v.has('bowtie')) {
    tri(c, 196, 392, 180, 384, 180, 400, '#e8b04e');
    tri(c, 196, 392, 212, 384, 212, 400, '#e8b04e');
  }
}

export const SCENES = [
  {
    name: 'Sleeper Carriage', sub: 'The Midnight Post Train departs',
    time: 150, draw: drawTrain,
    diffs: [
      { id: 'moon', x: 276, y: 110, r: 44, label: 'the moon moved' },
      { id: 'clock', x: 502, y: 84, r: 40, label: 'the clock time' },
      { id: 'poster', x: 94, y: 86, r: 34, label: 'sun or moon on the poster' },
      { id: 'scarf', x: 65, y: 244, r: 38, label: 'the scarf colour' },
      { id: 'curtain', x: 167, y: 150, r: 34, label: 'the curtain colour' },
      { id: 'shade', x: 96, y: 316, r: 36, label: 'the lamp shade' },
      { id: 'teapot', x: 248, y: 322, r: 36, label: 'the teapot colour' },
      { id: 'mug', x: 318, y: 336, r: 28, label: 'the mug colour' },
      { id: 'sticker', x: 122, y: 424, r: 30, label: 'the suitcase sticker' },
      { id: 'bow', x: 452, y: 372, r: 34, label: 'the cat\u2019s bow' },
      { id: 'blanket', x: 520, y: 262, r: 38, label: 'the lower blanket' },
      { id: 'pot', x: 540, y: 300, r: 34, label: 'the plant pot' },
      { id: 'mouse', x: 338, y: 468, r: 34, label: 'a stowaway mouse' },
    ],
  },
  {
    name: 'The Observatory', sub: 'First stop: chart the night sky',
    time: 160, draw: drawObservatory,
    diffs: [
      { id: 'star', x: 300, y: 60, r: 30, label: 'a missing star' },
      { id: 'planet', x: 412, y: 66, r: 42, label: 'the ringed planet moved' },
      { id: 'scope', x: 284, y: 276, r: 44, label: 'the telescope colour' },
      { id: 'chalk', x: 94, y: 182, r: 40, label: 'pi, rounded wrong' },
      { id: 'chart', x: 480, y: 156, r: 34, label: 'a star on the chart' },
      { id: 'globe', x: 76, y: 322, r: 30, label: 'a continent on the globe' },
      { id: 'flame', x: 186, y: 326, r: 30, label: 'the candle flame' },
      { id: 'owl', x: 470, y: 262, r: 40, label: 'the owl\u2019s feathers' },
      { id: 'hat', x: 486, y: 352, r: 38, label: 'the cat\u2019s wizard hat' },
      { id: 'mobile', x: 118, y: 96, r: 28, label: 'the hanging planet' },
      { id: 'mouse', x: 356, y: 470, r: 34, label: 'a stowaway mouse' },
    ],
  },
  {
    name: 'Dawn Bakery', sub: 'Warm rolls before sunrise',
    time: 160, draw: drawBakery,
    diffs: [
      { id: 'sun', x: 474, y: 140, r: 42, label: 'the rising sun moved' },
      { id: 'loaf', x: 160, y: 156, r: 38, label: 'the darker loaf' },
      { id: 'pretzel', x: 304, y: 152, r: 34, label: 'the pretzel' },
      { id: 'roll', x: 194, y: 232, r: 34, label: 'the pink roll' },
      { id: 'cake', x: 133, y: 322, r: 44, label: 'the cake icing' },
      { id: 'candle', x: 388, y: 336, r: 36, label: 'jar or candle' },
      { id: 'clock', x: 507, y: 300, r: 34, label: 'the oven clock' },
      { id: 'sign', x: 398, y: 283, r: 42, label: 'the open sign' },
      { id: 'mouse', x: 470, y: 478, r: 32, label: 'a stowaway mouse' },
    ],
  },
  {
    name: 'Lighthouse Keeper', sub: 'Keep the lamp lit till dawn',
    time: 170, draw: drawLighthouse,
    diffs: [
      { id: 'sail', x: 114, y: 158, r: 36, label: 'the boat\u2019s sail' },
      { id: 'gull', x: 109, y: 96, r: 36, label: 'the gull' },
      { id: 'roof', x: 456, y: 158, r: 44, label: 'the lamp roof' },
      { id: 'chart', x: 338, y: 140, r: 34, label: 'a mark on the sea chart' },
      { id: 'compass', x: 540, y: 96, r: 36, label: 'the compass needle' },
      { id: 'ink', x: 254, y: 340, r: 30, label: 'an ink blot' },
      { id: 'can', x: 448, y: 434, r: 36, label: 'an extra oil can' },
      { id: 'boots', x: 188, y: 434, r: 40, label: 'the keeper\u2019s boots' },
      { id: 'mouse', x: 120, y: 478, r: 32, label: 'a stowaway mouse' },
    ],
  },
  {
    name: 'The Map Library', sub: 'Every route the train has run',
    time: 180, draw: drawLibrary,
    diffs: [
      { id: 'book', x: 96, y: 92, r: 38, label: 'a leaning book' },
      { id: 'island', x: 294, y: 148, r: 32, label: 'the golden island' },
      { id: 'atlas', x: 320, y: 334, r: 32, label: 'a star in the atlas' },
      { id: 'flame', x: 368, y: 326, r: 30, label: 'the candle flame' },
      { id: 'globe', x: 210, y: 248, r: 30, label: 'a continent on the globe' },
      { id: 'cushion', x: 104, y: 440, r: 38, label: 'the armchair cushion' },
      { id: 'owlhat', x: 492, y: 258, r: 38, label: 'the owl\u2019s top hat' },
      { id: 'lantern', x: 388, y: 76, r: 30, label: 'the lantern glow' },
      { id: 'clock', x: 292, y: 214, r: 38, label: 'the library clock' },
      { id: 'mouse', x: 470, y: 472, r: 32, label: 'a stowaway mouse' },
    ],
  },
  {
    name: 'The Night Circus', sub: 'Last stop: the big top',
    time: 190, draw: drawCircus,
    diffs: [
      { id: 'costume', x: 162, y: 150, r: 42, label: 'the trapeze costume' },
      { id: 'trunk', x: 540, y: 346, r: 42, label: 'the elephant\u2019s trunk' },
      { id: 'blanket', x: 452, y: 287, r: 40, label: 'the elephant blanket' },
      { id: 'hat', x: 514, y: 246, r: 36, label: 'the elephant\u2019s top hat' },
      { id: 'ball', x: 292, y: 242, r: 32, label: 'a juggling ball' },
      { id: 'popcorn', x: 108, y: 336, r: 34, label: 'the pink popcorn' },
      { id: 'balloon', x: 552, y: 96, r: 40, label: 'a missing balloon' },
      { id: 'bulb', x: 292, y: 144, r: 32, label: 'a dark bulb' },
      { id: 'bowtie', x: 196, y: 392, r: 32, label: 'the cat\u2019s bow tie' },
      { id: 'mouse', x: 196, y: 472, r: 32, label: 'a stowaway mouse' },
    ],
  },
];
