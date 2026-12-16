// art-kit.js — cut-paper drawing primitives shared by every scene.
// Every prop is layered flat shapes with a soft drop shadow, so both
// panels share one hand-cut paper style and differences hide in detail.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function paper(c, x, y, w, h, r, fill, shadow = 5) {
  c.save();
  c.shadowColor = 'rgba(20,10,30,0.35)';
  c.shadowBlur = 0;
  c.shadowOffsetY = shadow;
  rr(c, x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
  c.restore();
}

export function disc(c, x, y, r, fill, shadow = 4) {
  c.save();
  c.shadowColor = 'rgba(20,10,30,0.35)';
  c.shadowOffsetY = shadow;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
  c.restore();
}

export function ring(c, x, y, r, stroke, width = 4) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke();
}

export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.save();
  c.shadowColor = 'rgba(20,10,30,0.3)';
  c.shadowOffsetY = 4;
  c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  c.restore();
}

export function star(c, x, y, r, fill, points = 5, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
  c.fillStyle = fill;
  c.fill();
}

export function grad(c, x, y, w, h, top, bottom) {
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

export function stripes(c, x, y, w, h, colors, sw = 18) {
  c.save();
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let i = 0, px = x - h; px < x + w + h; i++, px += sw) {
    c.fillStyle = colors[i % colors.length];
    c.fillRect(px, y, sw, h);
  }
  c.restore();
}

export function dots(c, x, y, w, h, gap, r, fill) {
  c.fillStyle = fill;
  for (let py = y + gap / 2; py < y + h; py += gap)
    for (let px = x + gap / 2; px < x + w; px += gap) {
      c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
    }
}

export function bookRow(c, x, y, books) {
  let px = x;
  for (const [w, h, col] of books) {
    paper(c, px, y - h, w, h, 2, col, 3);
    c.fillStyle = 'rgba(255,244,214,0.85)';
    c.fillRect(px + 2, y - h + 6, w - 4, 3);
    c.fillRect(px + 2, y - 12, w - 4, 3);
    px += w + 3;
  }
  return px;
}

export function plant(c, x, y, s, pot = '#c96f4a', leaf = '#4e9a6a') {
  tri(c, x - 16 * s, y, x + 16 * s, y, x + 11 * s, y + 26 * s, pot);
  tri(c, x - 16 * s, y, x + 16 * s, y, x - 11 * s, y + 26 * s, pot);
  paper(c, x - 18 * s, y - 7 * s, 36 * s, 9 * s, 3, pot, 3);
  for (const [dx, dy, r] of [[-14, -22, 13], [0, -34, 16], [15, -20, 12], [-6, -16, 11], [8, -28, 11]])
    disc(c, x + dx * s, y + dy * s, r * s, leaf, 3);
  disc(c, x - 4 * s, y - 38 * s, 6 * s, '#79c48f', 0);
}

export function lampGlow(c, x, y, r, color = 'rgba(255,205,110,') {
  const g = c.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color + '0.55)');
  g.addColorStop(1, color + '0)');
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}

export function tableLamp(c, x, y, shade = '#f2b04e') {
  lampGlow(c, x, y - 34, 86);
  paper(c, x - 4, y - 34, 8, 34, 3, '#5b4636', 3);
  disc(c, x, y + 2, 17, '#5b4636', 3);
  tri(c, x - 30, y - 30, x + 30, y - 30, x + 17, y - 62, shade);
  tri(c, x - 30, y - 30, x + 30, y - 30, x - 17, y - 62, shade);
  disc(c, x, y - 34, 8, '#ffe9b0', 0);
}

export function clockFace(c, x, y, r, hour, minute, rim = '#7a4a2b') {
  disc(c, x, y, r + 5, rim, 5);
  disc(c, x, y, r, '#fff6e0', 0);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    disc(c, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7), i % 3 === 0 ? 3 : 1.8, '#7a4a2b', 0);
  }
  const ha = ((hour % 12) + minute / 60) * Math.PI / 6;
  const ma = minute * Math.PI / 30;
  c.strokeStyle = '#43302a'; c.lineCap = 'round';
  c.lineWidth = 5; c.beginPath(); c.moveTo(x, y);
  c.lineTo(x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5); c.stroke();
  c.lineWidth = 3.5; c.beginPath(); c.moveTo(x, y);
  c.lineTo(x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78); c.stroke();
  disc(c, x, y, 4, '#c94f4f', 0);
}

export function cat(c, x, y, s, fur = '#e8913a', stripe = '#c96f2a') {
  // sitting cat, tail curled
  c.save();
  c.strokeStyle = fur; c.lineWidth = 9 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x + 26 * s, y + 16 * s, 20 * s, 0.4, 2.4); c.stroke();
  c.restore();
  disc(c, x, y + 8 * s, 24 * s, fur, 4);
  disc(c, x, y - 24 * s, 18 * s, fur, 4);
  tri(c, x - 17 * s, y - 34 * s, x - 6 * s, y - 34 * s, x - 15 * s, y - 52 * s, fur);
  tri(c, x + 17 * s, y - 34 * s, x + 6 * s, y - 34 * s, x + 15 * s, y - 52 * s, fur);
  tri(c, x - 14 * s, y - 37 * s, x - 9 * s, y - 37 * s, x - 13 * s, y - 47 * s, '#f6c6c6');
  tri(c, x + 14 * s, y - 37 * s, x + 9 * s, y - 37 * s, x + 13 * s, y - 47 * s, '#f6c6c6');
  for (const dx of [-12, 0, 12]) {
    c.strokeStyle = stripe; c.lineWidth = 4 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + dx * s, y - 40 * s); c.lineTo(x + dx * s, y - 30 * s); c.stroke();
  }
  disc(c, x - 7 * s, y - 24 * s, 2.6 * s, '#2b2030', 0);
  disc(c, x + 7 * s, y - 24 * s, 2.6 * s, '#2b2030', 0);
  tri(c, x - 3 * s, y - 17 * s, x + 3 * s, y - 17 * s, x, y - 13 * s, '#c94f6a');
  paper(c, x - 18 * s, y + 24 * s, 14 * s, 8 * s, 4 * s, fur, 2);
  paper(c, x + 5 * s, y + 24 * s, 14 * s, 8 * s, 4 * s, fur, 2);
}

export function mouse(c, x, y, s, fur = '#9a8fa8') {
  disc(c, x, y, 13 * s, fur, 3);
  disc(c, x + 12 * s, y - 3 * s, 8 * s, fur, 3);
  disc(c, x + 7 * s, y - 13 * s, 6 * s, fur, 2);
  disc(c, x + 7 * s, y - 13 * s, 3 * s, '#f6c6c6', 0);
  disc(c, x + 15 * s, y - 5 * s, 1.8 * s, '#2b2030', 0);
  disc(c, x + 20 * s, y - 1 * s, 2 * s, '#c94f6a', 0);
  c.strokeStyle = '#d9a7b8'; c.lineWidth = 3 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 12 * s, y + 4 * s);
  c.quadraticCurveTo(x - 30 * s, y + 10 * s, x - 38 * s, y - 4 * s); c.stroke();
}

export function teapot(c, x, y, s, body = '#4a7fa5') {
  disc(c, x, y, 20 * s, body, 4);
  paper(c, x - 20 * s, y + 12 * s, 40 * s, 6 * s, 3, body, 2);
  tri(c, x + 16 * s, y - 4 * s, x + 34 * s, y - 16 * s, x + 18 * s, y + 8 * s, body);
  c.strokeStyle = body; c.lineWidth = 6 * s;
  c.beginPath(); c.arc(x - 22 * s, y - 2 * s, 11 * s, 1.2, 4.6); c.stroke();
  disc(c, x, y - 20 * s, 6 * s, '#f2b04e', 2);
  paper(c, x - 12 * s, y - 20 * s, 24 * s, 6 * s, 3, body, 2);
  disc(c, x - 6 * s, y - 4 * s, 5 * s, 'rgba(255,255,255,0.5)', 0);
}

export function mug(c, x, y, s, col = '#c94f4f') {
  paper(c, x - 13 * s, y - 14 * s, 26 * s, 28 * s, 4, col, 3);
  c.strokeStyle = col; c.lineWidth = 5 * s;
  c.beginPath(); c.arc(x + 16 * s, y, 8 * s, -1.2, 1.2); c.stroke();
  c.fillStyle = '#6b4632';
  c.beginPath(); c.ellipse(x, y - 13 * s, 11 * s, 3.5 * s, 0, 0, Math.PI * 2); c.fill();
  heart(c, x, y + 2 * s, 6 * s, 'rgba(255,246,224,0.9)');
}

export function bunting(c, x1, y1, x2, y2, sag, colors, n = 9) {
  c.strokeStyle = 'rgba(60,40,50,0.7)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    tri(c, px - 13, py, px + 13, py, px, py + 30, colors[i % colors.length]);
  }
}

export function windowNight(c, x, y, w, h, moonX = 0.7) {
  paper(c, x - 8, y - 8, w + 16, h + 16, 14, '#6b4632', 6);
  c.save(); rr(c, x, y, w, h, 10); c.clip();
  grad(c, x, y, w, h, '#1d2a52', '#3a4a7a');
  const starsAt = [[0.12, 0.2], [0.3, 0.55], [0.45, 0.15], [0.6, 0.4], [0.85, 0.65], [0.2, 0.8], [0.55, 0.75], [0.9, 0.2]];
  for (const [fx, fy] of starsAt) star(c, x + fx * w, y + fy * h, 5, '#ffe9b0', 4);
  disc(c, x + moonX * w, y + h * 0.28, 24, '#f7e7b8', 0);
  disc(c, x + moonX * w + 11, y + h * 0.28 - 7, 20, '#26355e', 0);
  // rolling hills + tiny houses
  c.fillStyle = '#2e4a3e';
  c.beginPath(); c.moveTo(x, y + h);
  c.quadraticCurveTo(x + w * 0.3, y + h * 0.72, x + w * 0.55, y + h * 0.88);
  c.quadraticCurveTo(x + w * 0.8, y + h * 0.76, x + w, y + h * 0.9);
  c.lineTo(x + w, y + h); c.closePath(); c.fill();
  c.restore();
  c.strokeStyle = '#6b4632'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke();
  c.beginPath(); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke();
}

export function rug(c, x, y, w, h, base, ringCol) {
  c.save();
  c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
  c.fillStyle = base; c.fill();
  c.beginPath(); c.ellipse(x, y, w / 2 - 14, h / 2 - 9, 0, 0, Math.PI * 2);
  c.fillStyle = ringCol; c.fill();
  c.beginPath(); c.ellipse(x, y, w / 2 - 34, h / 2 - 20, 0, 0, Math.PI * 2);
  c.fillStyle = base; c.fill();
  c.restore();
}

export function pictureFrame(c, x, y, w, h, drawInner) {
  paper(c, x - 6, y - 6, w + 12, h + 12, 6, '#8a5a33', 5);
  c.save(); rr(c, x, y, w, h, 3); c.clip();
  drawInner(x, y, w, h);
  c.restore();
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  c.fillText(str, x, y);
}
