// input.js — mouse hunt, Twin Lens tracking and the keyboard reticle.

function createInputState() {
  return {
    lens: null, // { panelIndex, panelX, panelY } while the mouse studies a panel
    keyboardCursor: null, // { x, y } in panel space once arrows are used
  };
}

function boardPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * BOARD_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * BOARD_HEIGHT,
  };
}

function panelPointFromBoard(boardX, boardY) {
  for (const [index, origin] of [LEFT_PANEL, RIGHT_PANEL].entries()) {
    const panelX = boardX - origin.x;
    const panelY = boardY - origin.y;
    if (panelX >= 0 && panelX <= PANEL_WIDTH && panelY >= 0 && panelY <= PANEL_HEIGHT) {
      return { panelIndex: index, panelX, panelY };
    }
  }
  return null;
}

function bindBoardInput(canvas, input, handlers) {
  canvas.addEventListener('mousemove', (event) => {
    const point = boardPointFromEvent(canvas, event);
    input.lens = panelPointFromBoard(point.x, point.y);
  });
  canvas.addEventListener('mouseleave', () => {
    input.lens = null;
  });
  canvas.addEventListener('click', (event) => {
    const point = boardPointFromEvent(canvas, event);
    const panelPoint = panelPointFromBoard(point.x, point.y);
    if (panelPoint) handlers.onMark(panelPoint.panelX, panelPoint.panelY);
  });
}

function bindKeyboardInput(input, handlers) {
  const step = 22;
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key.startsWith('arrow')) {
      event.preventDefault();
      if (!input.keyboardCursor) input.keyboardCursor = { x: 300, y: 260 };
      if (key === 'arrowleft') input.keyboardCursor.x -= step;
      if (key === 'arrowright') input.keyboardCursor.x += step;
      if (key === 'arrowup') input.keyboardCursor.y -= step;
      if (key === 'arrowdown') input.keyboardCursor.y += step;
      input.keyboardCursor.x = Math.max(8, Math.min(PANEL_WIDTH - 8, input.keyboardCursor.x));
      input.keyboardCursor.y = Math.max(8, Math.min(PANEL_HEIGHT - 8, input.keyboardCursor.y));
    } else if (key === 'enter' || key === ' ') {
      if (input.keyboardCursor) {
        event.preventDefault();
        handlers.onMark(input.keyboardCursor.x, input.keyboardCursor.y);
      }
    } else if (key === 'h') {
      handlers.onHint();
    } else if (key === 'p' || key === 'escape') {
      handlers.onPauseToggle();
    }
  });
}
