// effects.js — the satisfying layer: pop rings, score popups, hint pulses and the Twin Lens.

function drawFoundRing(ctx, x, y, radius, ageSeconds) {
  const pop = ageSeconds < 0.45 ? 1 + Math.sin((ageSeconds / 0.45) * Math.PI) * 0.35 : 1;
  const ringRadius = radius * pop;
  ctx.save();
  ctx.strokeStyle = '#e8452c';
  ctx.lineWidth = 7;
  ctx.shadowColor = 'rgba(255,255,255,.95)';
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, ringRadius + 5, 0, Math.PI * 2);
  ctx.stroke();
  // check tick badge at the ring's shoulder
  const badgeX = x + ringRadius * 0.72;
  const badgeY = y - ringRadius * 0.72;
  ctx.fillStyle = '#57d977';
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(badgeX - 6, badgeY);
  ctx.lineTo(badgeX - 1.5, badgeY + 5);
  ctx.lineTo(badgeX + 7, badgeY - 5);
  ctx.stroke();
  ctx.restore();
}

function drawHintPulse(ctx, x, y, ageSeconds) {
  for (let i = 0; i < 3; i++) {
    const phase = (ageSeconds * 0.9 + i / 3) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - phase) * 0.95;
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 6 - phase * 3;
    ctx.beginPath();
    ctx.arc(x, y, 18 + phase * 64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.fillStyle = '#ffd97a';
  ctx.font = '900 30px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('?', x, y - 52 - Math.sin(ageSeconds * 5) * 5);
  ctx.restore();
}

function drawWrongMark(ctx, x, y, ageSeconds) {
  const alpha = Math.max(0, 1 - ageSeconds / 0.8);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#ff3b30';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  const s = 17;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.font = '900 26px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff3b30';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeText('−5s', x, y - 30);
  ctx.fillText('−5s', x, y - 30);
  ctx.restore();
}

function drawScorePopup(ctx, x, y, text, ageSeconds) {
  const alpha = Math.max(0, 1 - ageSeconds / 1.15);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '900 34px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#2a1a3e';
  const riseY = y - ageSeconds * 52;
  ctx.strokeText(text, x, riseY);
  ctx.fillStyle = '#ffd97a';
  ctx.fillText(text, x, riseY);
  ctx.restore();
}

// The Twin Lens: a magnifying ring over the panel you are studying, mirrored
// as a dashed ring on the twin so your eyes can compare the exact same spot.
function drawTwinLens(ctx, lensX, lensY, lensRadius, zoomedSceneCanvas, panelOriginX, panelOriginY) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(lensX, lensY, lensRadius, 0, Math.PI * 2);
  ctx.clip();
  const zoom = 1.9;
  ctx.drawImage(
    zoomedSceneCanvas,
    lensX - panelOriginX - lensRadius / zoom,
    lensY - panelOriginY - lensRadius / zoom,
    (lensRadius * 2) / zoom,
    (lensRadius * 2) / zoom,
    lensX - lensRadius,
    lensY - lensRadius,
    lensRadius * 2,
    lensRadius * 2,
  );
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#ffd97a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(lensX, lensY, lensRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#2a1a3e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(lensX, lensY, lensRadius + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#2a1a3e';
  ctx.beginPath();
  ctx.roundRect(lensX - 52, lensY - lensRadius - 30, 104, 24, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TWIN LENS', lensX, lensY - lensRadius - 13);
  ctx.restore();
}

function drawMirroredLensRing(ctx, x, y, lensRadius) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,217,122,.95)';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.arc(x, y, lensRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,217,122,.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x + 16, y);
  ctx.moveTo(x, y - 16);
  ctx.lineTo(x, y + 16);
  ctx.stroke();
  ctx.restore();
}

function drawKeyboardReticle(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#7ad9c2';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 34, y);
  ctx.lineTo(x - 12, y);
  ctx.moveTo(x + 12, y);
  ctx.lineTo(x + 34, y);
  ctx.moveTo(x, y - 34);
  ctx.lineTo(x, y - 12);
  ctx.moveTo(x, y + 12);
  ctx.lineTo(x, y + 34);
  ctx.stroke();
  ctx.restore();
}
