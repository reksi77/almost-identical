// scenes-greenhouse.js — Level 3 "The Glasshouse": shelves of pots, hanging vines and butterflies.

function drawPottedPlant(ctx, rng, x, y, scale, potColor, leafColors) {
  ctx.fillStyle = potColor;
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, y - 22 * scale);
  ctx.lineTo(x + 15 * scale, y - 22 * scale);
  ctx.lineTo(x + 11 * scale, y);
  ctx.lineTo(x - 11 * scale, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 17 * scale, y - 27 * scale, 34 * scale, 7 * scale);
  drawLeafCluster(ctx, rng, x, y - 44 * scale, 24 * scale, leafColors, 13);
}

function drawShelfUnit(ctx, rng, x, y, altered, potDiffId) {
  ctx.fillStyle = '#7a5a3e';
  ctx.fillRect(x, y, 8, 250);
  ctx.fillRect(x + 122, y, 8, 250);
  const potColors = ['#c96f4a', '#4a7d9e', '#d4a03c', '#9e5a7a', '#5a8a57', '#b5502f'];
  const leafSets = [['#3e7d44', '#57a85e', '#2e5e36'], ['#6ab86a', '#3e7d44', '#8fd94a']];
  for (let shelf = 0; shelf < 3; shelf++) {
    const shelfY = y + 78 + shelf * 84;
    ctx.fillStyle = '#966f4a';
    ctx.fillRect(x - 6, shelfY, 142, 9);
    for (let pot = 0; pot < 3; pot++) {
      const px = x + 26 + pot * 42;
      const isDiffPot = potDiffId !== null && shelf === 1 && pot === 2;
      const color = isDiffPot && altered.has(potDiffId) ? '#e8452c' : potColors[(shelf * 3 + pot) % potColors.length];
      drawPottedPlant(ctx, rng, px, shelfY, 0.92, color, leafSets[(shelf + pot) % 2]);
    }
  }
}

function drawHangingVine(ctx, rng, x, length, leafColors) {
  ctx.strokeStyle = '#3e7d44';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.quadraticCurveTo(x + 14, length * 0.55, x - 4, length);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = i / 9;
    const lx = x + Math.sin(t * 3.1) * 12;
    const ly = 12 + t * (length - 16);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate((i % 2 === 0 ? -0.7 : 0.7) + rng() * 0.3);
    ctx.fillStyle = leafColors[i % leafColors.length];
    ctx.beginPath();
    ctx.ellipse(9, 0, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#c96f4a';
  ctx.beginPath();
  ctx.arc(x, 6, 13, 0, Math.PI);
  ctx.fill();
}

function drawButterfly(ctx, x, y, wingColor, flap) {
  ctx.fillStyle = wingColor;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(side * (0.5 + flap * 0.25));
    ctx.beginPath();
    ctx.ellipse(side * 11, -4, 12, 7.5, side * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(side * 9, 6, 9, 6, side * -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#2e2a3a';
  ctx.beginPath();
  ctx.ellipse(x, y, 3, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintGlasshouse(ctx, altered, timeSeconds) {
  const rng = makeSeededRng(3303);
  paintSkyGradient(ctx, '#bfe8d8', '#e6f4d2', '#fdf6d8', 520);

  // glass dome panes over everything
  ctx.strokeStyle = 'rgba(90,140,130,.5)';
  ctx.lineWidth = 5;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 100, 520);
    ctx.quadraticCurveTo(300 + (i - 3) * 60, 60, 300 + (i - 3) * 95, -10);
    ctx.stroke();
  }
  for (const ringY of [70, 150, 240, 340]) {
    ctx.beginPath();
    ctx.ellipse(300, ringY + 130, 330, 150, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  // sunbeam through the glass — its tint is difference g10
  ctx.fillStyle = altered.has('g10') ? 'rgba(255,150,90,.30)' : 'rgba(255,240,170,.34)';
  ctx.beginPath();
  ctx.moveTo(70, 0);
  ctx.lineTo(190, 0);
  ctx.lineTo(330, 520);
  ctx.lineTo(150, 520);
  ctx.closePath();
  ctx.fill();

  // distant garden silhouettes through the glass
  ctx.fillStyle = 'rgba(90,150,100,.45)';
  for (const [tx, tr] of [[70, 52], [180, 66], [430, 58], [545, 48]]) {
    ctx.beginPath();
    ctx.arc(tx, 300, tr, 0, Math.PI * 2);
    ctx.fill();
  }

  // hanging vines — the middle one's length is difference g4
  drawHangingVine(ctx, rng, 96, 128, ['#3e7d44', '#57a85e']);
  drawHangingVine(ctx, rng, 205, 92, ['#57a85e', '#8fd94a']);
  drawHangingVine(ctx, rng, 300, altered.has('g4') ? 168 : 104, ['#2e7d5e', '#57a85e']);
  drawHangingVine(ctx, rng, 402, 118, ['#3e7d44', '#6ab86a']);
  drawHangingVine(ctx, rng, 508, 86, ['#57a85e', '#3e7d44']);

  // butterflies — the orange one is difference g1
  const flap = Math.sin(timeSeconds * 7) * 0.5 + 0.5;
  if (!altered.has('g1')) drawButterfly(ctx, 152, 122, '#ff8a2a', flap);
  drawButterfly(ctx, 452, 196, '#7a9eff', 1 - flap);
  drawButterfly(ctx, 262, 168, '#ff6b8a', flap);

  // a robin on the branch — difference g8
  ctx.strokeStyle = '#6b4632';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(408, 168);
  ctx.quadraticCurveTo(462, 146, 512, 158);
  ctx.stroke();
  drawLeafCluster(ctx, rng, 505, 146, 26, ['#3e7d44', '#57a85e'], 10);
  if (!altered.has('g8')) {
    ctx.fillStyle = '#8a6248';
    ctx.beginPath();
    ctx.ellipse(458, 138, 15, 11, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8452c';
    ctx.beginPath();
    ctx.ellipse(466, 142, 8, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6b4632';
    ctx.beginPath();
    ctx.arc(470, 128, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2b64f';
    ctx.beginPath();
    ctx.moveTo(477, 128);
    ctx.lineTo(487, 131);
    ctx.lineTo(477, 134);
    ctx.closePath();
    ctx.fill();
  }

  // shelves of pots left and right — one pot colour is difference g3
  drawShelfUnit(ctx, rng, 18, 150, altered, null);
  drawShelfUnit(ctx, rng, 452, 150, altered, 'g3');

  // the great monstera in the middle — a missing leaf is difference g7
  ctx.fillStyle = '#b5502f';
  ctx.beginPath();
  ctx.moveTo(258, 448);
  ctx.lineTo(342, 448);
  ctx.lineTo(328, 512);
  ctx.lineTo(272, 512);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(250, 436, 100, 16);
  const monsteraLeaves = [
    [300, 300, -0.2, 58], [238, 338, -0.9, 48], [364, 338, 0.9, 48],
    [262, 262, -0.55, 44], [342, 262, 0.55, 44], [300, 392, 0, 42],
  ];
  monsteraLeaves.forEach(([lx, ly, tilt, size], index) => {
    if (index === 0 && altered.has('g7')) return;
    ctx.strokeStyle = '#2e7d44';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(300, 440);
    ctx.quadraticCurveTo((300 + lx) / 2, (440 + ly) / 2, lx, ly);
    ctx.stroke();
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(tilt);
    ctx.fillStyle = index % 2 === 0 ? '#2e8a4e' : '#3e9e5e';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.62, size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(230,255,220,.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(0, size);
    ctx.stroke();
    ctx.restore();
  });

  // flower beds along the floor — left bed colour is difference g2
  ctx.fillStyle = '#7a5a3e';
  ctx.fillRect(0, 470, 600, 50);
  ctx.fillStyle = '#5e8a4e';
  ctx.fillRect(0, 462, 600, 14);
  for (let i = 0; i < 26; i++) {
    const fx = 16 + rng() * 568;
    const fy = 452 + rng() * 26;
    if (fx > 240 && fx < 362) continue;
    const color = fx < 200
      ? (altered.has('g2') ? '#b07aff' : '#ff6b8a')
      : ['#ffb03a', '#ff8a5c', '#fff3d6', '#ff6b8a'][i % 4];
    drawFlowerHead(ctx, fx, fy, 8.5, color);
  }
  // stepping stones — one stone's tint is difference g9
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === 2 && altered.has('g9') ? '#c9a0b8' : '#b8b2a4';
    ctx.beginPath();
    ctx.ellipse(196 + i * 52, 502 - (i % 2) * 6, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // toadstools — an extra one appears for difference g6
  const drawToadstool = (x, y, s) => {
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(x - 4 * s, y - 12 * s, 8 * s, 12 * s);
    ctx.fillStyle = '#e8452c';
    ctx.beginPath();
    ctx.arc(x, y - 12 * s, 13 * s, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#fff';
    for (const [dx, dy] of [[-6, -18], [3, -22], [8, -15]]) {
      ctx.beginPath();
      ctx.arc(x + dx * s, y + dy * s, 2.4 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  drawToadstool(176, 508, 0.9);
  if (altered.has('g6')) drawToadstool(216, 512, 1.05);

  // watering can — its colour is difference g5; a cat naps beside it
  const canColor = altered.has('g5') ? '#e8b13c' : '#4a90b8';
  ctx.fillStyle = canColor;
  ctx.beginPath();
  ctx.roundRect(498, 448, 46, 36, 7);
  ctx.fill();
  ctx.strokeStyle = canColor;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(498, 470);
  ctx.lineTo(468, 448);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(521, 446, 17, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#2e5e7d';
  ctx.beginPath();
  ctx.ellipse(466, 446, 9, 6, -0.6, 0, Math.PI * 2);
  ctx.fill();
  drawCatSilhouette(ctx, 430, 500, 1.05, '#4a3a52');
}
