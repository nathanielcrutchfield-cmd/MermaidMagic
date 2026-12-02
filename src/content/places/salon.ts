// The Hair Salon: try new looks on the mermaid. Scene is 1600 × 900.
import type { PlaceDef } from './types';
import { CATEGORIES } from '../cosmetics';

// Positions match the painted room (public/scenes/salon.webp): two shelves on each side.
const SHELF1 = 206, SHELF2 = 381;
const dyes = CATEGORIES.hairColor.options.slice(0, 9);
const dyeX = [1090, 1185, 1280, 1375, 1470, 1090, 1185, 1280, 1375];

export const SALON: PlaceDef = {
  id: 'salon',
  name: 'Seashell Salon',
  welcome: 'Welcome to the Seashell Salon!',
  npc: {
    name: 'Stella the Seahorse',
    x: 950, y: 440, w: 190, h: 300,
    lines: [
      'Hello, gorgeous! I am Stella!',
      'Float into the chair and look in the mirror!',
      'Drop a color bottle on your hair to try it!',
      'Snip snip! The scissors change your hairstyle!',
      'Brush her hair with the brush! So shiny!',
      'Try a bow or a crown from the shelf!',
      'Love it? Tap Keep It to keep your new look!',
    ],
  },
  toys: [
    { id: 'lights', x: 0, y: 20, w: 1600, h: 120, say: 'Twinkle twinkle!', fx: 'sparkle' },
    { id: 'basin', x: 40, y: 600, w: 260, h: 180, say: 'Splish splash! Squeaky clean hair!', fx: 'bubbles' },
    { id: 'hood', x: 1400, y: 470, w: 190, h: 330, say: 'Whirr! Fluffy and dry!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [
      { x1: 92, x2: 556, y: SHELF1 },
      { x1: 92, x2: 556, y: SHELF2 },
      { x1: 1050, x2: 1512, y: SHELF1 },
      { x1: 1050, x2: 1512, y: SHELF2 },
      { x1: 0, x2: 1600, y: 830 },
    ],
    swimMaxY: 620,
    floorY: 880,
    stations: [],
    dispensers: [],
    zones: [{ id: 'chair', kind: 'seat', x: 680, y: 470, w: 240, h: 380, snap: { x: 800, y: 520 } }],
    recipes: [],
    eat: {},
    onMermaid: {
      ...Object.fromEntries(dyes.map((d) => [`dye-${d.id}`, { set: { cat: 'hairColor', id: d.id }, say: `${d.label} hair!` }])),
      scissors: { cycle: { cat: 'hairStyle', dir: 1 }, say: 'Snip snip! New hairstyle!' },
      brush: { say: 'Brush, brush, brush! So smooth and shiny!' },
      comb: { cycle: { cat: 'hairStyle', dir: -1 }, say: 'Comb, comb, comb!' },
      'acc-bow': { toggle: { cat: 'acc', id: 'bow' }, say: 'A bow!' },
      'acc-flower': { toggle: { cat: 'acc', id: 'flower' }, say: 'A flower!' },
      'acc-starfish': { toggle: { cat: 'acc', id: 'starfish' }, say: 'A starfish clip!' },
      'acc-crown': { toggle: { cat: 'acc', id: 'crown' }, say: 'A crown! So royal!' },
      'acc-pearl-tiara': { toggle: { cat: 'acc', id: 'pearl-tiara' }, say: 'A pearl tiara!' },
    },
    start: {
      mermaid: { x: 800, y: 520 },
      items: [
        ...dyes.map((d, i) => ({ kind: `dye-${d.id}`, x: dyeX[i], y: i < 5 ? SHELF1 : SHELF2, tool: true })),
        { kind: 'scissors', x: 160, y: SHELF2, tool: true },
        { kind: 'comb', x: 280, y: SHELF2, tool: true },
        { kind: 'brush', x: 400, y: SHELF2, tool: true },
        ...['bow', 'flower', 'starfish', 'crown', 'pearl-tiara'].map((a, i) => ({ kind: `acc-${a}`, x: 140 + i * 92, y: SHELF1, tool: true })),
      ],
    },
  },
};
