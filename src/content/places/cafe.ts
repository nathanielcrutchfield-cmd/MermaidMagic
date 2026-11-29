// The Café. Scene is 1600 × 900; positions are in that space. Items are placed by their centre.
import type { PlaceDef } from './types';

const COUNTER_Y = 418; // centre of an item standing on the counter

export const CAFE: PlaceDef = {
  id: 'cafe',
  name: 'Bubble Café',
  welcome: 'Welcome to the Bubble Café!',
  npc: {
    name: 'Ollie the Octopus',
    x: 395, y: 205, w: 170, h: 250,
    lines: [
      'Hi! I can make eight drinks at once!',
      'Put a cup in the coffee machine!',
      'Try milk on your coffee for a latte!',
      'Mmm, cupcakes! Put the batter in the oven!',
      'Sprinkles make everything better!',
      'Take a seat! The table is by the window.',
    ],
  },
  rules: {
    surfaces: [
      { x1: 40, x2: 810, y: COUNTER_Y },
      { x1: 1250, x2: 1450, y: 712 },
      { x1: 0, x2: 1600, y: 800 },
    ],
    swimMaxY: 600,
    floorY: 870,
    stations: [
      { id: 'machine', kind: 'coffee', x: 70, y: 280, w: 200, h: 200, slot: { x: 170, y: COUNTER_Y } },
      { id: 'oven', kind: 'oven', x: 860, y: 380, w: 220, h: 280, slot: { x: 970, y: 535 } },
    ],
    dispensers: [
      { id: 'cups', spawns: 'cup', x: 285, y: 300, w: 95, h: 180, out: { x: 330, y: 700 }, max: 6, say: 'A cup!' },
      { id: 'bowl', spawns: 'batter', x: 690, y: 350, w: 110, h: 130, out: { x: 745, y: 700 }, max: 6, say: 'Cupcake batter!' },
      { id: 'case', spawns: 'donut', x: 1120, y: 430, w: 440, h: 210, out: { x: 1350, y: 712 }, max: 4, say: 'A donut!' },
    ],
    zones: [
      { id: 'chairL', kind: 'seat', x: 1120, y: 620, w: 140, h: 270, snap: { x: 1190, y: 595 } },
      { id: 'chairR', kind: 'seat', x: 1440, y: 620, w: 150, h: 270, snap: { x: 1510, y: 595 } },
    ],
    trash: { x: 10, y: 760, w: 110, h: 135 },
    recipes: [
      { station: 'coffee', drop: 'cup', makes: 'coffee', time: 2200, say: 'Fresh coffee!' },
      { station: 'coffee', drop: 'coffee', makes: 'coffee', time: 600 },
      { target: 'coffee', drop: 'milk', makes: 'latte', say: 'A latte!' },
      { target: 'latte', drop: 'sprinkles', makes: 'latte-sprinkles', say: 'Fancy!' },
      { station: 'oven', drop: 'batter', makes: 'cupcake', time: 3000, say: 'Ding! Cupcake!' },
      { target: 'cupcake', drop: 'sprinkles', makes: 'cupcake-sprinkles', say: 'Sprinkles!' },
      { target: 'donut', drop: 'sprinkles', makes: 'donut-sprinkles', say: 'Sprinkle donut!' },
    ],
    eat: { coffee: 'cup', latte: 'cup', 'latte-sprinkles': 'cup', cupcake: null, 'cupcake-sprinkles': null, donut: null, 'donut-sprinkles': null },
    start: {
      mermaid: { x: 560, y: 600 },
      items: [
        { kind: 'milk', x: 585, y: COUNTER_Y, tool: true },
        { kind: 'sprinkles', x: 645, y: COUNTER_Y, tool: true },
        { kind: 'cup', x: 1350, y: 712 },
      ],
    },
  },
};
