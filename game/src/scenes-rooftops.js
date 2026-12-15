// scenes-rooftops.js — Level 4 "Clocktower Rooftops": dusk roofs, laundry lines and pigeons.

function drawRoofBlock(ctx, rng, x, y, w, h, wallColor, roofColor) {
  ctx.fillStyle = wallColor;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 4);
  ctx.lineTo(x + w * 0.5, y - 44);
  ctx.lineTo(x + w + 8, y + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.22)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 8 + (w / 2 + 8) * (i / 5), y + 4 - 44 * (i / 5));
    ctx.lineTo(x + w + 8 - (w / 2 + 8) * (i / 5), y + 4 - 44 * (i / 5));
    ctx.stroke();
  }
  drawWindowGrid(ctx, rng, x + 14, y + 18, Math.max(2, Math.floor((w - 24) / 30)), Math.floor((h - 24) / 38),
    '#ffd97a', '#3a3462', 0.6, 30, 38);
}

function drawChimneyWithSmoke(ctx, x, y, puffs) {
  ctx.fillStyle = '#8a4a3e';
  ctx.fillRect(x, y, 26, 44);
  ctx.fillStyle = '#6e382e';
  ctx.fillRect(x - 3, y - 6, 32, 9);
  for (let i = 0; i < puffs; i++) {
    ctx.fillStyle = `rgba(240,236,248,${0.75 - i * 0.16})`;
    ctx.beginPath();
    ctx.arc(x + 13 + i * 13, y - 22 - i * 19, 10 + i * 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintClocktowerRooftops(ctx, altered, timeSeconds) {
  const rng = makeSeededRng(4404);
  paintSkyGradient(ctx, '#2b2350', '#7a4a7e', '#e88a5c', 520);

  // early stars and a crescent moon — one star is difference r9
  for (let i = 0; i < 55; i++) {
    ctx.fillStyle = `rgba(255,244,210,${0.3 + rng() * 0.65})`;
    ctx.beginPath();
    ctx.arc(rng() * 600, rng() * 190, rng() * 1.8 + 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!altered.has('r9')) drawStar(ctx, 72, 66, 12, '#ffe9a3');
  ctx.fillStyle = '#f6ecd2';
  ctx.beginPath();
  ctx.arc(540, 62, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a5e';
  ctx.beginPath();
  ctx.arc(552, 54, 20, 0, Math.PI * 2);
  ctx.fill();

  // a kite over the roofs — its tail bows are difference r12
  ctx.strokeStyle = 'rgba(255,240,210,.7)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(468, 96);
  ctx.quadraticCurveTo(440, 150, 452, 196);
  ctx.stroke();
  ctx.fillStyle = '#e8452c';
  ctx.beginPath();
  ctx.moveTo(468, 62);
  ctx.lineTo(492, 92);
  ctx.lineTo(468, 122);
  ctx.lineTo(444, 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.moveTo(468, 62);
  ctx.lineTo(492, 92);
  ctx.lineTo(468, 92);
  ctx.closePath();
  ctx.fill();
  const bowCount = altered.has('r12') ? 2 : 4;
  for (let i = 0; i < bowCount; i++) {
    const bx = 462 - i * 5;
    const by = 132 + i * 17;
    ctx.fillStyle = i % 2 === 0 ? '#7ad9c2' : '#ff9ecb';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx - 10, by - 6);
    ctx.lineTo(bx - 10, by + 6);
    ctx.closePath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + 10, by - 6);
    ctx.lineTo(bx + 10, by + 6);
    ctx.closePath();
    ctx.fill();
  }
  drawBird(ctx, 150, 96, 0.9, '#241c42');
  drawBird(ctx, 206, 128, 0.75, '#241c42');

  // far rooftops
  drawRoofBlock(ctx, rng, -16, 268, 190, 150, '#4a3a63', '#33264d');
  drawRoofBlock(ctx, rng, 430, 258, 190, 160, '#54406b', '#3a2a52');
  drawChimneyWithSmoke(ctx, 70, 196, altered.has('r4') ? 1 : 4);
  drawChimneyWithSmoke(ctx, 500, 190, 3);

  // the clocktower — its hands tell a different time for difference r1
  ctx.fillStyle = '#6e4a63';
  ctx.fillRect(262, 150, 92, 280);
  ctx.fillStyle = 'rgba(0,0,0,.18)';
  ctx.fillRect(330, 150, 24, 280);
  ctx.fillStyle = '#3a2a52';
  ctx.beginPath();
  ctx.moveTo(248, 152);
  ctx.lineTo(308, 66);
  ctx.lineTo(368, 152);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffd97a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(308, 66);
  ctx.lineTo(308, 44);
  ctx.stroke();
  drawStar(ctx, 308, 38, 9, '#ffd97a');
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.arc(308, 204, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a17';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#2e2a3a';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.arc(308 + Math.sin(a) * 30, 204 - Math.cos(a) * 30, i % 3 === 0 ? 3.4 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const hourAngle = altered.has('r1') ? (8.1 / 12) * Math.PI * 2 : (6.85 / 12) * Math.PI * 2;
  const minuteAngle = altered.has('r1') ? (2 / 60) * Math.PI * 2 : (51 / 60) * Math.PI * 2;
  ctx.strokeStyle = '#2e2a3a';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(308, 204);
  ctx.lineTo(308 + Math.sin(hourAngle) * 20, 204 - Math.cos(hourAngle) * 20);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(308, 204);
  ctx.lineTo(308 + Math.sin(minuteAngle) * 29, 204 - Math.cos(minuteAngle) * 29);
  ctx.stroke();
  ctx.fillStyle = '#e8452c';
  ctx.beginPath();
  ctx.arc(308, 204, 5, 0, Math.PI * 2);
  ctx.fill();
  drawWindowGrid(ctx, rng, 282, 268, 2, 3, '#ffd97a', '#3a3462', 0.65, 30, 40);
  ctx.fillStyle = '#3a2a52';
  ctx.beginPath();
  ctx.roundRect(290, 392, 36, 42, 16);
  ctx.fill();

  // laundry line between the roofs — one shirt is difference r3
  ctx.strokeStyle = 'rgba(255,240,210,.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(356, 232);
  ctx.quadraticCurveTo(452, 262, 566, 224);
  ctx.stroke();
  const laundry = [
    [386, 244, '#fff3d6'], [424, 252, '#7ad9c2'],
    [452, 254, altered.has('r3') ? '#ff6b8a' : '#57a8e8'],
    [492, 248, '#ffd97a'], [528, 238, '#ff9ecb'],
  ];
  for (const [lx, ly, color] of laundry) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(lx - 15, ly);
    ctx.lineTo(lx - 7, ly - 6);
    ctx.lineTo(lx + 7, ly - 6);
    ctx.lineTo(lx + 15, ly);
    ctx.lineTo(lx + 11, ly + 26);
    ctx.lineTo(lx - 11, ly + 26);
    ctx.closePath();
    ctx.fill();
  }

  // satellite dish — it has swivelled for difference r7
  ctx.strokeStyle = '#cbb8e8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(548, 330);
  ctx.lineTo(548, 292);
  ctx.stroke();
  ctx.save();
  ctx.translate(548, 284);
  ctx.rotate(altered.has('r7') ? 0.85 : -0.5);
  ctx.fillStyle = '#e8dcff';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6fd6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -20);
  ctx.stroke();
  ctx.fillStyle = '#e8452c';
  ctx.beginPath();
  ctx.arc(0, -21, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // near rooftops, the stage floor of the hunt
  drawRoofBlock(ctx, rng, -24, 402, 264, 140, '#7a4a52', '#5e3345');
  drawRoofBlock(ctx, rng, 368, 396, 256, 146, '#6e4460', '#52304a');

  // a patched tile patch — difference r8
  ctx.fillStyle = altered.has('r8') ? '#2a9d8f' : '#8a4a5e';
  ctx.beginPath();
  ctx.moveTo(128, 446);
  ctx.lineTo(172, 420);
  ctx.lineTo(196, 442);
  ctx.lineTo(150, 466);
  ctx.closePath();
  ctx.fill();

  // window that goes dark on the right block — difference r5
  ctx.fillStyle = altered.has('r5') ? '#3a3462' : '#ffe9a3';
  ctx.fillRect(514, 414, 21, 31);
  ctx.strokeStyle = '#33264d';
  ctx.lineWidth = 2;
  ctx.strokeRect(514, 414, 21, 31);

  // flower box under a window — difference r11
  ctx.fillStyle = '#54382a';
  ctx.fillRect(226, 452, 58, 13);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = altered.has('r11') ? '#b07aff' : '#ff6b8a';
    ctx.beginPath();
    ctx.arc(234 + i * 10, 448, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#57a85e';
    ctx.beginPath();
    ctx.arc(238 + i * 10, 454, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // pigeons on the ridge — one is difference r6; a cat watches, r2
  const drawPigeon = (x, y) => {
    ctx.fillStyle = '#9aa3b8';
    ctx.beginPath();
    ctx.ellipse(x, y, 11, 8, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6e7a94';
    ctx.beginPath();
    ctx.arc(x + 10, y - 7, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e88a5c';
    ctx.beginPath();
    ctx.moveTo(x + 15, y - 7);
    ctx.lineTo(x + 21, y - 5);
    ctx.lineTo(x + 15, y - 3);
    ctx.closePath();
    ctx.fill();
  };
  drawPigeon(168, 352);
  if (!altered.has('r6')) drawPigeon(208, 344);
  drawPigeon(428, 348);
  if (!altered.has('r2')) drawCatSilhouette(ctx, 104, 382, 1.15, '#241c33');

  // shop sign at street level — its emblem is difference r10
  ctx.fillStyle = '#2e2450';
  ctx.fillRect(0, 486, 600, 34);
  ctx.fillStyle = '#f2b64f';
  ctx.beginPath();
  ctx.roundRect(368, 458, 64, 40, 8);
  ctx.fill();
  ctx.strokeStyle = '#8a5a17';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (altered.has('r10')) {
    ctx.fillStyle = '#7a4a9e';
    ctx.beginPath();
    ctx.arc(400, 478, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2b64f';
    ctx.beginPath();
    ctx.arc(407, 472, 11, 0, Math.PI * 2);
    ctx.fill();
  } else {
    drawStar(ctx, 400, 478, 15, '#7a4a9e');
  }
  ctx.fillStyle = 'rgba(255,214,120,.5)';
  for (let i = 0; i < 8; i++) ctx.fillRect(24 + i * 74, 500, 34, 5);
  void timeSeconds;
}
