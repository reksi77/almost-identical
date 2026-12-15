// differences.js — the level catalogue: every hidden difference, where it lives, and how it hides.
// Coordinates are in panel space (600 x 520). kind: missing | recolour | extra | moved.

const PANEL_WIDTH = 600;
const PANEL_HEIGHT = 520;

const LEVELS = [
  {
    id: 'harbor-dawn',
    name: 'Harbor Dawn',
    tagline: 'Fishing boats, one lighthouse, and the first light doing mischief.',
    difficulty: '●○○○',
    timeSeconds: 180,
    hints: 3,
    differences: [
      { id: 'h1', x: 122, y: 82, radius: 32, kind: 'missing', label: 'a gull has flown off' },
      { id: 'h2', x: 543, y: 200, radius: 36, kind: 'recolour', label: 'lighthouse stripes changed colour' },
      { id: 'h3', x: 196, y: 345, radius: 42, kind: 'missing', label: 'the big sail lost its stripes' },
      { id: 'h4', x: 87, y: 258, radius: 26, kind: 'recolour', label: 'one harbor window went dark' },
      { id: 'h5', x: 330, y: 486, radius: 32, kind: 'extra', label: 'an extra barrel on the pier' },
      { id: 'h6', x: 182, y: 290, radius: 28, kind: 'recolour', label: 'the pennant changed colour' },
      { id: 'h7', x: 448, y: 438, radius: 36, kind: 'recolour', label: 'the small boat was repainted' },
      { id: 'h8', x: 520, y: 445, radius: 34, kind: 'missing', label: 'a pier lamp stopped glowing' },
    ],
  },
  {
    id: 'night-market',
    name: 'Night Market',
    tagline: 'Lanterns, dumpling steam and a crowd that will not stand still.',
    difficulty: '●●○○',
    timeSeconds: 210,
    hints: 3,
    differences: [
      { id: 'm1', x: 212, y: 58, radius: 28, kind: 'missing', label: 'the brightest star is gone' },
      { id: 'm2', x: 300, y: 156, radius: 32, kind: 'recolour', label: 'one lantern burns blue' },
      { id: 'm3', x: 78, y: 315, radius: 42, kind: 'recolour', label: 'a stall awning changed colour' },
      { id: 'm4', x: 250, y: 304, radius: 36, kind: 'moved', label: 'the shop sign swapped its emblem' },
      { id: 'm5', x: 366, y: 392, radius: 40, kind: 'recolour', label: 'oranges became green apples' },
      { id: 'm6', x: 182, y: 462, radius: 28, kind: 'missing', label: 'someone lost their hat' },
      { id: 'm7', x: 512, y: 288, radius: 34, kind: 'extra', label: 'a cat claimed the stall roof' },
      { id: 'm8', x: 300, y: 222, radius: 32, kind: 'missing', label: 'a lantern is missing' },
      { id: 'm9', x: 541, y: 198, radius: 28, kind: 'recolour', label: 'a rooftop window went dark' },
    ],
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse',
    tagline: 'Forty kinds of green, and the plants are definitely cheating.',
    difficulty: '●●●○',
    timeSeconds: 240,
    hints: 3,
    differences: [
      { id: 'g1', x: 152, y: 122, radius: 32, kind: 'missing', label: 'the orange butterfly left' },
      { id: 'g2', x: 100, y: 458, radius: 46, kind: 'recolour', label: 'the left flower bed changed colour' },
      { id: 'g3', x: 562, y: 292, radius: 32, kind: 'recolour', label: 'one shelf pot was repainted' },
      { id: 'g4', x: 300, y: 140, radius: 38, kind: 'moved', label: 'a hanging vine grew longer' },
      { id: 'g5', x: 521, y: 466, radius: 38, kind: 'recolour', label: 'the watering can changed colour' },
      { id: 'g6', x: 216, y: 496, radius: 30, kind: 'extra', label: 'a new toadstool popped up' },
      { id: 'g7', x: 300, y: 300, radius: 48, kind: 'missing', label: 'the monstera lost its top leaf' },
      { id: 'g8', x: 458, y: 138, radius: 32, kind: 'missing', label: 'the robin flew away' },
      { id: 'g9', x: 300, y: 500, radius: 32, kind: 'recolour', label: 'a stepping stone changed tint' },
      { id: 'g10', x: 150, y: 180, radius: 50, kind: 'recolour', label: 'the sunbeam turned warmer' },
    ],
  },
  {
    id: 'clocktower-rooftops',
    name: 'Clocktower Rooftops',
    tagline: 'Dusk over the old town. Even the clock is lying to you.',
    difficulty: '●●●●',
    timeSeconds: 300,
    hints: 2,
    differences: [
      { id: 'r1', x: 308, y: 204, radius: 44, kind: 'moved', label: 'the clock tells a different time' },
      { id: 'r2', x: 104, y: 378, radius: 38, kind: 'missing', label: 'the roof cat slipped away' },
      { id: 'r3', x: 452, y: 266, radius: 32, kind: 'recolour', label: 'a shirt on the line changed colour' },
      { id: 'r4', x: 100, y: 165, radius: 42, kind: 'missing', label: 'chimney smoke thinned out' },
      { id: 'r5', x: 524, y: 429, radius: 30, kind: 'recolour', label: 'a window went dark' },
      { id: 'r6', x: 208, y: 344, radius: 30, kind: 'missing', label: 'a pigeon left the ridge' },
      { id: 'r7', x: 548, y: 284, radius: 36, kind: 'moved', label: 'the satellite dish swivelled' },
      { id: 'r8', x: 162, y: 443, radius: 38, kind: 'recolour', label: 'the roof patch changed colour' },
      { id: 'r9', x: 72, y: 66, radius: 28, kind: 'missing', label: 'the first star is missing' },
      { id: 'r10', x: 400, y: 478, radius: 38, kind: 'moved', label: 'the shop sign swapped its emblem' },
      { id: 'r11', x: 255, y: 450, radius: 38, kind: 'recolour', label: 'the flower box changed colour' },
      { id: 'r12', x: 458, y: 150, radius: 42, kind: 'missing', label: 'the kite lost tail bows' },
    ],
  },
];

function totalDifferenceCount() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}

function findDifferenceAt(level, panelX, panelY, alreadyFound) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of level.differences) {
    if (alreadyFound.has(diff.id)) continue;
    const distance = Math.hypot(panelX - diff.x, panelY - diff.y);
    if (distance <= diff.radius && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}
