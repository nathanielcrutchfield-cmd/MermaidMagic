// The Hair Salon: try new looks on the mermaid. Scene is 1600 × 900.
import type { PlaceDef } from './types';
import { CATEGORIES } from '../cosmetics';

const SHELF1 = 205, SHELF2 = 365;
const dyes = CATEGORIES.hairColor.options.slice(0, 9);
const dyeX = [975, 1085, 1195, 1305, 1415, 975, 1085, 1195, 1305];

export const SALON: PlaceDef = {
  id: 'salon',
  name: 'Seashell Salon',
  welcome: 'Welcome to the Seashell Salon!',
  npc: {
    name: 'Stella the Seahorse',
    x: 840, y: 440, w: 150, h: 300,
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
    { id: 'chandelier', x: 1140, y: 40, w: 120, h: 110, say: 'Ooh, so sparkly!', fx: 'sparkle' },
    { id: 'pictures', x: 70, y: 300, w: 420, h: 135, say: 'So many hairstyles to try!', fx: 'hearts' },
    { id: 'plant', x: 1260, y: 610, w: 140, h: 200, say: 'A happy plant!', fx: 'sparkle' },
    { id: 'towels', x: 230, y: 550, w: 80, h: 60, say: 'Fluffy towels!', fx: 'bubbles' },

    { id: 'basin', x: 60, y: 600, w: 250, h: 180, say: 'Splish splash! Squeaky clean hair!', fx: 'bubbles' },
    { id: 'hood', x: 1400, y: 470, w: 190, h: 330, say: 'Whirr! Fluffy and dry!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [
      { x1: 60, x2: 500, y: SHELF1 },
      { x1: 930, x2: 1470, y: SHELF1 },
      { x1: 930, x2: 1360, y: SHELF2 },
      { x1: 330, x2: 520, y: 560 },
      { x1: 0, x2: 1600, y: 800 },
    ],
    swimMaxY: 600,
    floorY: 870,
    stations: [],
    dispensers: [],
    zones: [{ id: 'chair', kind: 'seat', x: 590, y: 480, w: 240, h: 400, snap: { x: 710, y: 495 } }],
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
      mermaid: { x: 710, y: 495 },
      items: [
        ...dyes.map((d, i) => ({ kind: `dye-${d.id}`, x: dyeX[i], y: i < 5 ? SHELF1 : SHELF2, tool: true })),
        { kind: 'scissors', x: 380, y: 560, tool: true },
        { kind: 'comb', x: 470, y: 560, tool: true },
        { kind: 'brush', x: 1450, y: 365, tool: true },
        ...['bow', 'flower', 'starfish', 'crown', 'pearl-tiara'].map((a, i) => ({ kind: `acc-${a}`, x: 100 + i * 90, y: SHELF1, tool: true })),
      ],
    },
  },
};
