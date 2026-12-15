// scene-primitives.js — shared storybook brushes every painted scene is built from.
// Each scene painter resets the seeded rng, so both twin panels get identical clutter.

function makeSeededRng(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function paintSkyGradient(ctx, topColor, midColor, bottomColor, height) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, topColor);
  sky.addColorStop(0.55, midColor);
  sky.addColorStop(1, bottomColor);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, height);
}

function drawSoftCloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 6, 21], [-12, -10, 18], [16, -8, 16]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 44 * scale, y, 88 * scale, 12 * scale);
}

function drawBird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 14 * scale, y);
  ctx.quadraticCurveTo(x - 5 * scale, y - 9 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y - 9 * scale, x + 14 * scale, y);
  ctx.stroke();
}

function drawStar(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawWindowGrid(ctx, rng, x, y, cols, rows, litColor, darkColor, litChance, cellW = 16, cellH = 20) {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const wx = x + col * cellW;
      const wy = y + row * cellH;
      ctx.fillStyle = rng() < litChance ? litColor : darkColor;
      ctx.fillRect(wx, wy, cellW - 6, cellH - 7);
      ctx.fillStyle = 'rgba(255,255,255,.28)';
      ctx.fillRect(wx, wy, cellW - 6, 3);
    }
  }
}

function drawHouse(ctx, x, y, w, h, wallColor, roofColor) {
  ctx.fillStyle = wallColor;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 2);
  ctx.lineTo(x + w / 2, y - h * 0.42);
  ctx.lineTo(x + w + 6, y + 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.16)';
  ctx.fillRect(x + w - 9, y, 9, h);
}

function drawRoundTree(ctx, x, y, scale, leafColor, trunkColor = '#6b4632') {
  ctx.fillStyle = trunkColor;
  ctx.fillRect(x - 4 * scale, y - 34 * scale, 8 * scale, 36 * scale);
  ctx.fillStyle = leafColor;
  for (const [dx, dy, r] of [[0, -62, 30], [-24, -44, 21], [24, -44, 22], [0, -38, 24]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  ctx.beginPath();
  ctx.arc(x - 10 * scale, y - 70 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawLampPost(ctx, x, y, scale, glowing) {
  ctx.strokeStyle = '#2e2a3a';
  ctx.lineWidth = 4 * scale;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 52 * scale);
  ctx.stroke();
  if (glowing) {
    const glow = ctx.createRadialGradient(x, y - 58 * scale, 2, x, y - 58 * scale, 34 * scale);
    glow.addColorStop(0, 'rgba(255,214,120,.95)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 58 * scale, 34 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = glowing ? '#ffd97a' : '#8d93a5';
  ctx.beginPath();
  ctx.arc(x, y - 58 * scale, 8 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e2a3a';
  ctx.lineWidth = 2 * scale;
  ctx.stroke();
}

function drawLittlePerson(ctx, x, y, scale, coatColor, hatColor, withHat = true) {
  ctx.fillStyle = coatColor;
  ctx.beginPath();
  ctx.moveTo(x - 9 * scale, y);
  ctx.lineTo(x - 6 * scale, y - 26 * scale);
  ctx.lineTo(x + 6 * scale, y - 26 * scale);
  ctx.lineTo(x + 9 * scale, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath();
  ctx.arc(x, y - 33 * scale, 7.5 * scale, 0, Math.PI * 2);
  ctx.fill();
  if (withHat) {
    ctx.fillStyle = hatColor;
    ctx.fillRect(x - 11 * scale, y - 40 * scale, 22 * scale, 4 * scale);
    ctx.fillRect(x - 7 * scale, y - 49 * scale, 14 * scale, 10 * scale);
  }
}

function drawCatSilhouette(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 15 * scale, 9 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 13 * scale, y - 8 * scale, 7 * scale, 0, Math.PI * 2);
  ctx.fill();
  for (const dx of [8, 17]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * scale, y - 13 * scale);
    ctx.lineTo(x + (dx + 2) * scale, y - 20 * scale);
    ctx.lineTo(x + (dx + 5) * scale, y - 12 * scale);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 14 * scale, y - 2 * scale);
  ctx.quadraticCurveTo(x - 24 * scale, y - 14 * scale, x - 18 * scale, y - 24 * scale);
  ctx.stroke();
}

function drawLeafCluster(ctx, rng, x, y, radius, colors, leafCount = 14) {
  for (let i = 0; i < leafCount; i++) {
    const angle = rng() * Math.PI * 2;
    const dist = rng() * radius;
    const lx = x + Math.cos(angle) * dist;
    const ly = y + Math.sin(angle) * dist * 0.72;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFlowerHead(ctx, x, y, radius, petalColor, centerColor = '#ffd97a') {
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * radius * 0.72, y + Math.sin(a) * radius * 0.72, radius * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

function drawBarrel(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y - 16 * scale, 13 * scale, 17 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.35)';
  ctx.lineWidth = 2.5 * scale;
  for (const dy of [-26, -16, -6]) {
    ctx.beginPath();
    ctx.ellipse(x, y + dy * scale, 12.5 * scale, 4 * scale, 0, 0, Math.PI);
    ctx.stroke();
  }
}

function drawCrate(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y - size, size, size);
  ctx.strokeStyle = 'rgba(0,0,0,.4)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y - size, size, size);
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x + size, y - size);
  ctx.lineTo(x, y);
  ctx.stroke();
}
