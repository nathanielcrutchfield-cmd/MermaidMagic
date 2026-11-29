// The Shell Boutique: pretend outfits. Drag one onto the mermaid to wear it (free, while playing in town).
import type { PlaceDef } from './types';
import type { WearSlot } from '../../lib/town';

/** Every outfit piece and where it goes on her. */
export const WEARABLES: Record<string, WearSlot> = {
  'fins-sneakers': 'fins', 'fins-sparkle': 'fins', 'fins-boots': 'fins', 'fins-flower': 'fins',
  'hat-sun': 'hat', 'hat-beanie': 'hat', 'hat-cap': 'hat', 'hat-party': 'hat',
  'glasses-heart': 'glasses', 'glasses-star': 'glasses', 'glasses-round': 'glasses',
  'necklace-pearls': 'necklace', 'necklace-shell': 'necklace', 'necklace-heart': 'necklace',
};

const TOP = 215, MID = 395, LOW = 575;

export const BOUTIQUE: PlaceDef = {
  id: 'boutique',
  name: 'Shell Boutique',
  welcome: 'Welcome to the Shell Boutique!',
  npc: {
    name: 'Jade the Jellyfish',
    x: 1180, y: 330, w: 170, h: 260,
    lines: [
      'Hi, darling! I am Jade! Try anything on!',
      'Drag tail bling onto your tail!',
      'Sunglasses make you look so cool!',
      'A hat for every day of the week!',
      'Drop the same thing again to take it off!',
      'You look fin-tastic!',
    ],
  },
  toys: [
    { id: 'register', x: 1395, y: 495, w: 80, h: 60, say: 'Ka-ching!', fx: 'sparkle' },
    { id: 'chandelier', x: 740, y: 40, w: 120, h: 100, say: 'Sparkle sparkle!', fx: 'sparkle' },
    { id: 'flowers', x: 1485, y: 480, w: 90, h: 70, say: 'Smell the flowers!', fx: 'hearts' },
    { id: 'sketches', x: 610, y: 185, w: 360, h: 135, say: 'Pretty dress designs!', fx: 'hearts' },
    { id: 'hatboxes', x: 1245, y: 595, w: 120, h: 160, say: 'Surprise hat boxes!', fx: 'sparkle' },
    { id: 'bags', x: 1390, y: 695, w: 110, h: 80, say: 'Shopping bags!', fx: 'notes' },
{ id: 'speaker', x: 1440, y: 120, w: 130, h: 170, say: 'Dance party!', fx: 'notes' }],
  rules: {
    surfaces: [
      { x1: 40, x2: 560, y: TOP }, { x1: 40, x2: 560, y: MID }, { x1: 40, x2: 560, y: LOW },
      { x1: 600, x2: 1000, y: 395 },
      { x1: 0, x2: 1600, y: 800 },
    ],
    swimMaxY: 600,
    floorY: 870,
    stations: [],
    dispensers: [],
    zones: [],
    recipes: [],
    eat: {},
    wearables: WEARABLES,
    start: {
      mermaid: { x: 860, y: 600 },
      items: [
        ...['hat-sun', 'hat-beanie', 'hat-cap', 'hat-party'].map((k, i) => ({ kind: k, x: 95 + i * 128, y: TOP, tool: true })),
        ...['glasses-heart', 'glasses-star', 'glasses-round'].map((k, i) => ({ kind: k, x: 110 + i * 160, y: MID, tool: true })),
        ...['necklace-pearls', 'necklace-shell', 'necklace-heart'].map((k, i) => ({ kind: k, x: 110 + i * 160, y: LOW, tool: true })),
        ...['fins-sneakers', 'fins-sparkle', 'fins-boots', 'fins-flower'].map((k, i) => ({ kind: k, x: 650 + i * 100, y: 395, tool: true })),
      ],
    },
  },
};
