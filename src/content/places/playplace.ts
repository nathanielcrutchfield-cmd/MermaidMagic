// The Play Place. Scene is 1600 × 900.
import type { PlaceDef } from './types';

export const PLAYPLACE: PlaceDef = {
  id: 'playplace',
  name: 'Splash Play Place',
  welcome: 'Welcome to the Splash Play Place!',
  npc: {
    name: 'Coach Shelly',
    x: 1270, y: 170, w: 210, h: 220,
    lines: [
      'Hi! I am Coach Shelly! Let’s play!',
      'Put your mermaid at the top of the slide!',
      'Jump in the ball pit! Splash!',
      'Bounce, bounce, bounce on the trampoline!',
      'Can you climb all the way up the wall?',
      'Whee! You are a super swimmer!',
    ],
  },
  toys: [
    { id: 'teddy', x: 290, y: 655, w: 80, h: 125, say: 'A big teddy bear hug!', fx: 'hearts' },
    { id: 'blocks', x: 60, y: 650, w: 225, h: 150, say: 'A, B, C, D!', fx: 'notes' },
    { id: 'mobile', x: 830, y: 60, w: 200, h: 170, say: 'Stars and moons!', fx: 'sparkle' },
    { id: 'cushions', x: 520, y: 690, w: 400, h: 80, say: 'Boing! So squishy!', fx: 'bubbles' },
    { id: 'flags', x: 560, y: 30, w: 140, h: 90, say: 'Hooray! A party!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [{ x1: 0, x2: 1600, y: 840 }],
    swimMaxY: 580,
    floorY: 875,
    stations: [],
    dispensers: [],
    zones: [
      { id: 'slide', kind: 'slide', x: 400, y: 120, w: 240, h: 260, snap: { x: 560, y: 195 }, to: { x: 1040, y: 575 },
        // follows the curve of the chute
        path: [{ x: 560, y: 195 }, { x: 640, y: 212 }, { x: 710, y: 250 }, { x: 762, y: 330 }, { x: 805, y: 450 }, { x: 848, y: 560 }, { x: 905, y: 645 }, { x: 975, y: 650 }, { x: 1040, y: 575 }] },
      { id: 'tramp', kind: 'trampoline', x: 1000, y: 540, w: 210, h: 340, snap: { x: 1105, y: 575 } },
      { id: 'pit', kind: 'pit', x: 1220, y: 500, w: 370, h: 390, snap: { x: 1400, y: 690 } },
      { id: 'wall', kind: 'wall', x: 40, y: 40, w: 340, h: 700 },
    ],
    recipes: [],
    eat: {},
    start: {
      mermaid: { x: 720, y: 570 },
      items: [
        { kind: 'ball-red', x: 640, y: 840 },
        { kind: 'ball-blue', x: 820, y: 850 },
        { kind: 'ball-yellow', x: 300, y: 850 },
      ],
    },
  },
};
