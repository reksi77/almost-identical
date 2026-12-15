// scenes-market.js — Level 2 "Night Market": lantern strings, food stalls and a crowd after dark.

function drawLanternString(ctx, rng, y, sag, alteredId, altered, count) {
  ctx.strokeStyle = 'rgba(255,240,210,.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, y);
  ctx.quadraticCurveTo(300, y + sag * 2, 606, y);
  ctx.stroke();
  const lanternColors = ['#ff6b4a', '#ffd97a', '#ff9ecb', '#7ad9c2', '#ffb03a'];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const lx = -6 + t * 612;
    const ly = y + 2 * sag * t * (1 - t) * 2 + 12;
    const isAlteredLantern = alteredId !== null && i === 4;
    if (isAlteredLantern && alteredId === 'm8' && altered.has('m8')) continue;
    const color = isAlteredLantern && alteredId === 'm2' && altered.has('m2')
      ? '#57c7ff' : lanternColors[i % lanternColors.length];
    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 30);
    glow.addColorStop(0, 'rgba(255,214,120,.55)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 11, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,40,20,.6)';
    ctx.lineWidth = 1.6;
    for (const dx of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(lx + dx, ly - 13);
      ctx.lineTo(lx + dx, ly + 13);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd97a';
    ctx.fillRect(lx - 2, ly + 14, 4, 9);
    rng();
  }
}

function drawMarketStall(ctx, x, awningA, awningB, goodsColor, rng) {
  // counter and posts
  ctx.fillStyle = '#6b4632';
  ctx.fillRect(x, 408, 128, 66);
  ctx.fillStyle = '#8a6248';
  ctx.fillRect(x - 4, 400, 136, 12);
  ctx.fillStyle = '#54382a';
  ctx.fillRect(x + 4, 318, 7, 88);
  ctx.fillRect(x + 117, 318, 7, 88);
  // striped awning
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.beginPath();
    ctx.moveTo(x - 8 + i * 18, 330);
    ctx.lineTo(x + 6 + i * 18, 296);
    ctx.lineTo(x + 24 + i * 18, 296);
    ctx.lineTo(x + 10 + i * 18, 330);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = awningA;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(x + 1 + i * 18, 332, 9, 0, Math.PI);
    ctx.fill();
  }
  // goods piled on the counter
  for (let i = 0; i < 16; i++) {
    const gx = x + 14 + (i % 8) * 14 + rng() * 4;
    const gy = 396 - Math.floor(i / 8) * 13;
    ctx.fillStyle = goodsColor;
    ctx.beginPath();
    ctx.arc(gx, gy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath();
    ctx.arc(gx - 2.5, gy - 2.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // jars behind the counter
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ['#c96f4a', '#7a9e57', '#d4a03c', '#9e5a7a', '#4a7d9e'][i];
    ctx.fillRect(x + 14 + i * 23, 362, 15, 26);
    ctx.fillStyle = 'rgba(255,255,255,.3)';
    ctx.fillRect(x + 16 + i * 23, 365, 4, 20);
  }
}

function paintNightMarket(ctx, altered, timeSeconds) {
  const rng = makeSeededRng(2202);
  paintSkyGradient(ctx, '#141433', '#2b2350', '#4a2f5e', 520);

  // moon and stars — one bright star is difference m1
  ctx.fillStyle = '#f6ecd2';
  ctx.beginPath();
  ctx.arc(88, 66, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1a3e';
  ctx.beginPath();
  ctx.arc(104, 56, 26, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 70; i++) {
    const sx = rng() * 600;
    const sy = rng() * 210;
    ctx.fillStyle = `rgba(255,244,210,${0.35 + rng() * 0.6})`;
    ctx.beginPath();
    ctx.arc(sx, sy, rng() * 1.9 + 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!altered.has('m1')) drawStar(ctx, 212, 58, 11, '#ffe9a3');

  // rooftops behind the stalls, windows mostly lit
  const roofTops = [[-10, 196, 150], [128, 168, 170], [286, 190, 150], [424, 160, 186]];
  for (const [rx, ry, rw] of roofTops) {
    ctx.fillStyle = '#241c42';
    ctx.fillRect(rx, ry, rw, 300 - ry);
    ctx.fillStyle = '#171233';
    ctx.beginPath();
    ctx.moveTo(rx - 8, ry + 4);
    ctx.lineTo(rx + rw / 2, ry - 42);
    ctx.lineTo(rx + rw + 8, ry + 4);
    ctx.closePath();
    ctx.fill();
    drawWindowGrid(ctx, rng, rx + 16, ry + 22, Math.floor((rw - 30) / 26), 2, '#ffd97a', '#3a3462', 0.72, 26, 32);
  }
  // the rooftop window that goes dark — difference m9
  ctx.fillStyle = altered.has('m9') ? '#3a3462' : '#ffe9a3';
  ctx.fillRect(532, 186, 19, 25);
  ctx.strokeStyle = '#171233';
  ctx.lineWidth = 2;
  ctx.strokeRect(532, 186, 19, 25);

  // three swaying lantern strings — m2 recolours one, m8 removes one
  const sway = Math.sin(timeSeconds * 0.9) * 3;
  drawLanternString(ctx, rng, 118 + sway, 26, 'm2', altered, 9);
  drawLanternString(ctx, rng, 188 - sway, 22, 'm8', altered, 9);
  drawLanternString(ctx, rng, 252 + sway * 0.6, 18, null, altered, 11);

  // hanging shop sign — its emblem is difference m4
  ctx.fillStyle = '#54382a';
  ctx.fillRect(246, 258, 6, 26);
  ctx.fillStyle = '#f2b64f';
  ctx.beginPath();
  ctx.roundRect(222, 282, 56, 44, 8);
  ctx.fill();
  ctx.strokeStyle = '#8a5a17';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (altered.has('m4')) {
    drawStar(ctx, 250, 304, 15, '#b5502f');
  } else {
    ctx.fillStyle = '#b5502f';
    ctx.beginPath();
    ctx.ellipse(244, 304, 16, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(258, 304);
    ctx.lineTo(270, 294);
    ctx.lineTo(270, 314);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2b64f';
    ctx.beginPath();
    ctx.arc(236, 301, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // four stalls — awning m3, fruit m5, rooftop cat m7
  drawMarketStall(ctx, 14, altered.has('m3') ? '#2a9d8f' : '#e8452c', '#fff3d6', '#ffb03a', rng);
  drawMarketStall(ctx, 158, '#7a4a9e', '#ffe9c9', '#ff6b8a', rng);
  drawMarketStall(ctx, 302, '#2a7d8f', '#fff3d6', altered.has('m5') ? '#8fd94a' : '#ff8a2a', rng);
  drawMarketStall(ctx, 446, '#d4a03c', '#fff3d6', '#c94a6d', rng);
  if (altered.has('m7')) drawCatSilhouette(ctx, 512, 288, 0.95, '#1c1633');

  // street and crowd
  ctx.fillStyle = '#2e2450';
  ctx.fillRect(0, 474, 600, 46);
  ctx.fillStyle = 'rgba(255,214,120,.16)';
  for (let i = 0; i < 12; i++) ctx.fillRect(20 + i * 50, 492, 26, 5);
  drawCrate(ctx, 150, 512, 30, '#8a6248');
  drawCrate(ctx, 420, 514, 26, '#75513a');

  const crowd = [
    [64, '#e8452c', '#ffd97a', true], [122, '#2a7d8f', '#fff6e8', true],
    [182, '#f2b64f', '#b5502f', !altered.has('m6')], [248, '#7ad9c2', '#2e2a3a', true],
    [318, '#ff6b8a', '#fff3d6', true], [384, '#4a6ab8', '#ffd97a', true],
    [452, '#8fd94a', '#54382a', true], [532, '#c94a6d', '#ffe9c9', true],
  ];
  for (const [px, coat, hat, withHat] of crowd) {
    drawLittlePerson(ctx, px, 516, 1.12, coat, hat, withHat);
  }
}
