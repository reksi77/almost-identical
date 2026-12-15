// scenes-harbor.js — Level 1 "Harbor Dawn": lighthouse, fishing boats and a busy pier at sunrise.

function drawFishingBoat(ctx, x, y, scale, hullColor, sailColor, stripedSail, flagColor) {
  // hull
  ctx.fillStyle = hullColor;
  ctx.beginPath();
  ctx.moveTo(x - 62 * scale, y);
  ctx.lineTo(x + 62 * scale, y);
  ctx.lineTo(x + 44 * scale, y + 26 * scale);
  ctx.lineTo(x - 42 * scale, y + 26 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillRect(x - 62 * scale, y - 5 * scale, 124 * scale, 6 * scale);
  // mast and sail
  ctx.strokeStyle = '#5a3d2b';
  ctx.lineWidth = 4 * scale;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 104 * scale);
  ctx.stroke();
  ctx.fillStyle = sailColor;
  ctx.beginPath();
  ctx.moveTo(x + 4 * scale, y - 100 * scale);
  ctx.lineTo(x + 4 * scale, y - 8 * scale);
  ctx.lineTo(x + 52 * scale, y - 8 * scale);
  ctx.closePath();
  ctx.fill();
  if (stripedSail) {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#e8452c';
    for (let i = 0; i < 3; i++) ctx.fillRect(x, y - (86 - i * 26) * scale, 56 * scale, 11 * scale);
    ctx.restore();
  }
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.moveTo(x - 4 * scale, y - 96 * scale);
  ctx.lineTo(x - 4 * scale, y - 8 * scale);
  ctx.lineTo(x - 40 * scale, y - 8 * scale);
  ctx.closePath();
  ctx.fill();
  // pennant flag on the mast top
  ctx.fillStyle = flagColor;
  ctx.beginPath();
  ctx.moveTo(x, y - 104 * scale);
  ctx.lineTo(x + 24 * scale, y - 97 * scale);
  ctx.lineTo(x, y - 90 * scale);
  ctx.closePath();
  ctx.fill();
}

function paintHarborDawn(ctx, altered, timeSeconds) {
  const rng = makeSeededRng(1101);
  paintSkyGradient(ctx, '#7fb2e5', '#f6c177', '#ffe3b3', 310);

  // rising sun with a soft halo
  const halo = ctx.createRadialGradient(472, 92, 8, 472, 92, 95);
  halo.addColorStop(0, 'rgba(255,236,170,.95)');
  halo.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(360, 0, 240, 210);
  ctx.fillStyle = '#ffdf8e';
  ctx.beginPath();
  ctx.arc(472, 92, 34, 0, Math.PI * 2);
  ctx.fill();

  drawSoftCloud(ctx, 105, 62, 1, 'rgba(255,244,224,.95)');
  drawSoftCloud(ctx, 300, 44, 0.75, 'rgba(255,238,214,.9)');
  drawSoftCloud(ctx, 548, 150, 0.6, 'rgba(255,244,224,.85)');

  // gulls — one of them is difference h1
  drawBird(ctx, 66, 118, 1, '#33506e');
  if (!altered.has('h1')) drawBird(ctx, 122, 82, 1.15, '#33506e');
  drawBird(ctx, 196, 128, 0.9, '#33506e');
  drawBird(ctx, 356, 96, 0.8, '#4a6a8a');

  // far headland and the row of harbor houses
  ctx.fillStyle = '#8a7bb8';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(140, 238, 300, 292);
  ctx.lineTo(600, 300);
  ctx.lineTo(600, 320);
  ctx.lineTo(0, 320);
  ctx.closePath();
  ctx.fill();
  const houseColors = ['#f4e3c2', '#e8b4a0', '#bcd6e8', '#f2d492', '#d9c6e8'];
  const roofColors = ['#b5502f', '#7a4a63', '#3f6d8e', '#a03d2d', '#5d5470'];
  for (let i = 0; i < 5; i++) {
    const hx = 18 + i * 88;
    drawHouse(ctx, hx, 238, 74, 66, houseColors[i], roofColors[i]);
    drawWindowGrid(ctx, rng, hx + 10, 250, 3, 2, '#ffd97a', '#4a5a78', 0.55, 20, 24);
    ctx.fillStyle = '#6b4632';
    ctx.fillRect(hx + 30, 276, 15, 28);
  }
  // the one window that changes — difference h4 sits on the first house
  ctx.fillStyle = altered.has('h4') ? '#4a5a78' : '#ffe9a3';
  ctx.fillRect(80, 250, 14, 17);
  ctx.strokeStyle = '#6b4632';
  ctx.lineWidth = 2;
  ctx.strokeRect(80, 250, 14, 17);

  drawRoundTree(ctx, 452, 308, 0.85, '#4e8a5a');
  drawRoundTree(ctx, 486, 312, 0.65, '#67a86b');

  // bunting strung between the harbor houses, flower boxes under windows
  ctx.strokeStyle = 'rgba(90,60,40,.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, 226);
  ctx.quadraticCurveTo(240, 262, 452, 222);
  ctx.stroke();
  const buntingColors = ['#e8452c', '#ffd97a', '#2a9d8f', '#ff9ecb', '#57a8e8'];
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const bx = 24 + t * 428;
    const by = 226 + Math.sin(t * Math.PI) * 20 - t * 4;
    ctx.fillStyle = buntingColors[i % buntingColors.length];
    ctx.beginPath();
    ctx.moveTo(bx - 7, by);
    ctx.lineTo(bx + 7, by);
    ctx.lineTo(bx, by + 13);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 5; i++) {
    const hx = 18 + i * 88;
    ctx.fillStyle = '#6b4632';
    ctx.fillRect(hx + 8, 272, 58, 8);
    for (let f = 0; f < 7; f++) {
      ctx.fillStyle = buntingColors[(i + f) % buntingColors.length];
      ctx.beginPath();
      ctx.arc(hx + 14 + f * 8.5, 270, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // distant sailboats on the horizon line
  for (const [bx, bs] of [[96, 0.32], [262, 0.26], [398, 0.3]]) {
    ctx.fillStyle = 'rgba(255,246,232,.92)';
    ctx.beginPath();
    ctx.moveTo(bx, 308 - 44 * bs * 2);
    ctx.lineTo(bx, 306);
    ctx.lineTo(bx + 30 * bs * 2, 306);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7a4a3e';
    ctx.fillRect(bx - 20 * bs * 2, 306, 56 * bs * 2, 5);
  }

  // lighthouse on its rock — stripe colour is difference h2
  ctx.fillStyle = '#6e6285';
  ctx.beginPath();
  ctx.moveTo(492, 330);
  ctx.lineTo(520, 292);
  ctx.lineTo(566, 292);
  ctx.lineTo(592, 330);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#fff6e8' : (altered.has('h2') ? '#2a9d8f' : '#e8452c');
    const topY = 168 + i * 32;
    ctx.fillRect(518 + i * 1.5, topY, 50 - i * 3, 32);
  }
  ctx.fillStyle = '#2e2a3a';
  ctx.fillRect(512, 146, 62, 24);
  ctx.fillStyle = '#ffe9a3';
  ctx.fillRect(528, 150, 30, 17);
  ctx.beginPath();
  ctx.moveTo(506, 146);
  ctx.lineTo(543, 118);
  ctx.lineTo(580, 146);
  ctx.closePath();
  ctx.fillStyle = '#b5502f';
  ctx.fill();

  // sea with dawn sparkle
  const sea = ctx.createLinearGradient(0, 308, 0, 520);
  sea.addColorStop(0, '#4a90b8');
  sea.addColorStop(1, '#25607f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 308, 600, 212);
  ctx.strokeStyle = 'rgba(255,233,180,.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const wx = rng() * 590;
    const wy = 322 + rng() * 180;
    const drift = Math.sin(timeSeconds * 1.4 + i) * 4;
    ctx.beginPath();
    ctx.moveTo(wx + drift, wy);
    ctx.lineTo(wx + drift + 14 + rng() * 22, wy);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,223,142,.35)';
  ctx.beginPath();
  ctx.moveTo(448, 310);
  ctx.lineTo(498, 310);
  ctx.lineTo(528, 520);
  ctx.lineTo(418, 520);
  ctx.closePath();
  ctx.fill();

  // boats — sail stripes h3, pennant h6, small hull h7
  drawFishingBoat(ctx, 168, 392, 1.05, '#b5502f', '#fff6e8', !altered.has('h3'),
    altered.has('h6') ? '#2a9d8f' : '#e8452c');
  drawFishingBoat(ctx, 448, 424, 0.72, altered.has('h7') ? '#7a4a9e' : '#2a7d8f', '#ffe9c9', true, '#f2b64f');
  drawFishingBoat(ctx, 322, 348, 0.45, '#3f6d8e', '#fff6e8', false, '#33506e');

  // wooden pier across the bottom
  ctx.fillStyle = '#8a6248';
  ctx.fillRect(0, 452, 600, 68);
  ctx.fillStyle = '#75513a';
  for (let x = 0; x < 600; x += 42) ctx.fillRect(x, 452, 3, 68);
  ctx.fillStyle = '#9c7250';
  ctx.fillRect(0, 452, 600, 10);
  for (const px of [40, 180, 320, 460, 570]) {
    ctx.fillStyle = '#5d4030';
    ctx.fillRect(px, 500, 12, 20);
  }

  // pier clutter: crates, barrels, ropes, people
  drawCrate(ctx, 36, 500, 40, '#c99a63');
  drawCrate(ctx, 82, 500, 32, '#b98a52');
  drawCrate(ctx, 52, 462, 30, '#d4a96e');
  drawBarrel(ctx, 140, 502, 1, '#a06a42');
  drawBarrel(ctx, 172, 502, 0.9, '#8a5a38');
  if (altered.has('h5')) drawBarrel(ctx, 330, 502, 1, '#a06a42');
  drawCrate(ctx, 368, 500, 36, '#c99a63');
  drawBarrel(ctx, 428, 502, 0.95, '#96653e');
  ctx.strokeStyle = '#e8d9b0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(262, 492, 17, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(262, 492, 9, 0, Math.PI * 2);
  ctx.stroke();

  drawLittlePerson(ctx, 228, 502, 1.05, '#e8452c', '#ffd97a');
  drawLittlePerson(ctx, 292, 504, 0.95, '#2a7d8f', '#fff6e8');
  drawLittlePerson(ctx, 478, 502, 1, '#7a4a9e', '#f2b64f');

  // gulls perched on pier posts and a fish arcing out of the water
  for (const gx of [206, 338, 556]) {
    ctx.fillStyle = '#5d4030';
    ctx.fillRect(gx - 4, 438, 8, 22);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(gx, 432, 11, 7.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(gx + 10, 426, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2b64f';
    ctx.beginPath();
    ctx.moveTo(gx + 15, 426);
    ctx.lineTo(gx + 22, 428);
    ctx.lineTo(gx + 15, 430);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c9d4e2';
    ctx.beginPath();
    ctx.ellipse(gx - 2, 431, 7, 4, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(96, 428, 16, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.fillStyle = '#7ad9c2';
  ctx.save();
  ctx.translate(96, 412);
  ctx.rotate(-0.5);
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-22, -7);
  ctx.lineTo(-22, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // pier lamps — the right-hand glow is difference h8
  drawLampPost(ctx, 118, 500, 0.95, true);
  drawLampPost(ctx, 520, 500, 0.95, !altered.has('h8'));
}
