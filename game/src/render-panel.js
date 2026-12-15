// render-panel.js — paints the twin panels: same painter, one with the altered set.

const BOARD_WIDTH = 1240;
const BOARD_HEIGHT = 540;
const LEFT_PANEL = { x: 12, y: 10 };
const RIGHT_PANEL = { x: 628, y: 10 };
const LENS_RADIUS = 86;

const SCENE_PAINTERS = {
  'harbor-dawn': paintHarborDawn,
  'night-market': paintNightMarket,
  glasshouse: paintGlasshouse,
  'clocktower-rooftops': paintClocktowerRooftops,
};

function painterForLevel(level) {
  return SCENE_PAINTERS[level.id];
}

function alteredIdSet(level) {
  return new Set(level.differences.map((d) => d.id));
}

// Offscreen copy of each panel so the Twin Lens can zoom real pixels.
const panelBuffers = [document.createElement('canvas'), document.createElement('canvas')];
for (const buffer of panelBuffers) {
  buffer.width = PANEL_WIDTH;
  buffer.height = PANEL_HEIGHT;
}

function paintPanelIntoBuffer(buffer, level, altered, timeSeconds) {
  const bufferCtx = buffer.getContext('2d');
  bufferCtx.clearRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  painterForLevel(level)(bufferCtx, altered, timeSeconds);
}

function drawPanelFrame(ctx, origin, caption) {
  ctx.save();
  ctx.strokeStyle = '#f2b64f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(origin.x - 3, origin.y - 3, PANEL_WIDTH + 6, PANEL_HEIGHT + 6, 14);
  ctx.stroke();
  ctx.fillStyle = '#2a1a3e';
  ctx.beginPath();
  ctx.roundRect(origin.x + 14, origin.y + PANEL_HEIGHT - 40, 168, 32, 9);
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.font = '900 19px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(caption, origin.x + 98, origin.y + PANEL_HEIGHT - 17);
  ctx.restore();
}

function renderBoard(ctx, state, level, view) {
  const { timeSeconds, lens, keyboardCursor } = view;
  ctx.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);
  const background = ctx.createLinearGradient(0, 0, 0, BOARD_HEIGHT);
  background.addColorStop(0, '#2b1d47');
  background.addColorStop(1, '#1c1233');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);

  const shake = state.elapsedSeconds < state.shakeUntilSeconds
    ? Math.sin(state.elapsedSeconds * 90) * 5 : 0;

  paintPanelIntoBuffer(panelBuffers[0], level, new Set(), timeSeconds);
  paintPanelIntoBuffer(panelBuffers[1], level, alteredIdSet(level), timeSeconds);

  const origins = [LEFT_PANEL, RIGHT_PANEL];
  origins.forEach((origin, index) => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(origin.x + shake, origin.y, PANEL_WIDTH, PANEL_HEIGHT, 12);
    ctx.clip();
    ctx.drawImage(panelBuffers[index], origin.x + shake, origin.y);
    ctx.restore();
    drawPanelFrame(ctx, { x: origin.x + shake, y: origin.y }, index === 0 ? 'ORIGINAL' : 'THE TWIN');
  });

  // found rings on BOTH panels, so the pair reads as one hunt
  for (const diff of level.differences) {
    if (!state.foundIds.has(diff.id)) continue;
    const age = state.elapsedSeconds - (state.foundAtSeconds.get(diff.id) ?? 0);
    for (const origin of origins) {
      drawFoundRing(ctx, origin.x + shake + diff.x, origin.y + diff.y, Math.max(30, diff.radius), age);
    }
  }
  if (state.hintTarget) {
    const age = state.elapsedSeconds - state.hintShownAtSeconds;
    for (const origin of origins) {
      drawHintPulse(ctx, origin.x + shake + state.hintTarget.x, origin.y + state.hintTarget.y, age);
    }
  }
  for (const mark of state.wrongMarks) {
    const age = state.elapsedSeconds - mark.bornAtSeconds;
    for (const origin of origins) {
      drawWrongMark(ctx, origin.x + shake + mark.x, origin.y + mark.y, age);
    }
  }
  for (const popup of state.scorePopups) {
    const age = state.elapsedSeconds - popup.bornAtSeconds;
    drawScorePopup(ctx, LEFT_PANEL.x + shake + popup.x, LEFT_PANEL.y + popup.y, popup.text, age);
  }

  // Twin Lens over the studied panel, dashed mirror ring on the other
  if (lens && state.screen === 'playing') {
    const studied = lens.panelIndex;
    const mirror = 1 - studied;
    drawMirroredLensRing(
      ctx,
      origins[mirror].x + shake + lens.panelX,
      origins[mirror].y + lens.panelY,
      LENS_RADIUS,
    );
    drawTwinLens(
      ctx,
      origins[studied].x + shake + lens.panelX,
      origins[studied].y + lens.panelY,
      LENS_RADIUS,
      panelBuffers[studied],
      origins[studied].x + shake,
      origins[studied].y,
    );
  }
  if (keyboardCursor && state.screen === 'playing') {
    for (const origin of origins) {
      drawKeyboardReticle(ctx, origin.x + shake + keyboardCursor.x, origin.y + keyboardCursor.y);
    }
  }

  // last-minute pressure vignette
  if (state.screen === 'playing' && state.timeLeftSeconds < 60) {
    const pulse = 0.16 + Math.sin(timeSeconds * 4) * 0.07;
    const vignette = ctx.createRadialGradient(620, 270, 380, 620, 270, 760);
    vignette.addColorStop(0, 'rgba(232,69,44,0)');
    vignette.addColorStop(1, `rgba(232,69,44,${pulse})`);
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);
  }
}

// Small thumbnail of a scene for the level-select cards.
function renderLevelThumbnail(canvas, level) {
  const thumbCtx = canvas.getContext('2d');
  thumbCtx.save();
  thumbCtx.scale(canvas.width / PANEL_WIDTH, canvas.height / PANEL_HEIGHT);
  painterForLevel(level)(thumbCtx, new Set(), 1.2);
  thumbCtx.restore();
}
