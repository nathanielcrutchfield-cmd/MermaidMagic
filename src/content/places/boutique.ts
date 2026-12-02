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

// Positions match the painted room (public/scenes/boutique.webp): three cabinets and two wall shelves.
const C1 = 324, C2 = 428, C3 = 526; // middle cabinet shelves
const L1 = 292, L2 = 399;           // left cabinet shelves

export const BOUTIQUE: PlaceDef = {
  id: 'boutique',
  name: 'Shell Boutique',
  welcome: 'Welcome to the Shell Boutique!',
  npc: {
    name: 'Jade the Jellyfish',
    x: 1060, y: 440, w: 244, h: 280,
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
    { id: 'sign', x: 550, y: 40, w: 500, h: 120, say: 'Boutique! So many pretty things!', fx: 'hearts' },
    { id: 'hatboxes', x: 345, y: 180, w: 200, h: 90, say: 'Surprise hat boxes!', fx: 'sparkle' },
    { id: 'bags', x: 1055, y: 300, w: 205, h: 92, say: 'Shopping bags!', fx: 'notes' },
    { id: 'lights', x: 0, y: 30, w: 1600, h: 90, say: 'Twinkle twinkle!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [
      { x1: 605, x2: 995, y: C1 }, { x1: 605, x2: 995, y: C2 }, { x1: 605, x2: 995, y: C3 },
      { x1: 60, x2: 290, y: L1 }, { x1: 60, x2: 290, y: L2 }, { x1: 60, x2: 290, y: 504 },
      { x1: 1310, x2: 1540, y: 292 }, { x1: 1310, x2: 1540, y: 399 }, { x1: 1310, x2: 1540, y: 504 },
      { x1: 340, x2: 550, y: 224 }, { x1: 340, x2: 550, y: 348 }, { x1: 1050, x2: 1265, y: 224 }, { x1: 1050, x2: 1265, y: 348 },
      { x1: 0, x2: 1600, y: 860 },
    ],
    swimMaxY: 640,
    floorY: 890,
    stations: [],
    dispensers: [],
    zones: [],
    recipes: [],
    eat: {},
    wearables: WEARABLES,
    start: {
      mermaid: { x: 800, y: 640 },
      items: [
        ...['hat-sun', 'hat-beanie', 'hat-cap', 'hat-party'].map((k, i) => ({ kind: k, x: 655 + i * 97, y: C1, tool: true })),
        ...['fins-sneakers', 'fins-sparkle', 'fins-boots', 'fins-flower'].map((k, i) => ({ kind: k, x: 655 + i * 97, y: C2, tool: true })),
        ...['necklace-pearls', 'necklace-shell', 'necklace-heart'].map((k, i) => ({ kind: k, x: 700 + i * 100, y: C3, tool: true })),
        { kind: 'glasses-heart', x: 118, y: L1, tool: true },
        { kind: 'glasses-star', x: 232, y: L1, tool: true },
        { kind: 'glasses-round', x: 175, y: L2, tool: true },
      ],
    },
  },
};
