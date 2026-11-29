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
  rules: {
    stations: [],
    dispensers: [],
    zones: [
      { id: 'slide', kind: 'slide', x: 400, y: 120, w: 240, h: 260, snap: { x: 525, y: 190 }, to: { x: 960, y: 735 } },
      { id: 'tramp', kind: 'trampoline', x: 1000, y: 540, w: 210, h: 340, snap: { x: 1105, y: 640 } },
      { id: 'pit', kind: 'pit', x: 1220, y: 500, w: 370, h: 390, snap: { x: 1400, y: 690 } },
      { id: 'wall', kind: 'wall', x: 40, y: 40, w: 340, h: 700 },
    ],
    recipes: [],
    eat: {},
    start: {
      mermaid: { x: 720, y: 720 },
      items: [
        { kind: 'ball-red', x: 640, y: 840 },
        { kind: 'ball-blue', x: 820, y: 850 },
        { kind: 'ball-yellow', x: 300, y: 850 },
      ],
    },
  },
};
