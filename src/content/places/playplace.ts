// The Play Place. Scene is 1600 × 900.
import type { PlaceDef } from './types';

export const PLAYPLACE: PlaceDef = {
  id: 'playplace',
  name: 'Splash Play Place',
  welcome: 'Welcome to the Splash Play Place!',
  npc: {
    name: 'Coach Shelly',
    x: 1410, y: 600, w: 158, h: 235,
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
    { id: 'sign', x: 580, y: 50, w: 440, h: 150, say: 'Underwater Play Place! Let us play!', fx: 'sparkle' },
    { id: 'windowL', x: 0, y: 260, w: 270, h: 250, say: 'Hello, little fishies!', fx: 'bubbles' },
    { id: 'windowR', x: 1325, y: 260, w: 275, h: 250, say: 'Hello, little fishies!', fx: 'bubbles' },
    { id: 'flagsL', x: 60, y: 140, w: 270, h: 110, say: 'Hooray! A party!', fx: 'sparkle' },
    { id: 'flagsR', x: 1270, y: 140, w: 270, h: 110, say: 'Hooray! A party!', fx: 'sparkle' },
    { id: 'star', x: 430, y: 230, w: 120, h: 90, say: 'A shiny star!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [{ x1: 0, x2: 1600, y: 860 }],
    swimMaxY: 640,
    floorY: 890,
    stations: [],
    dispensers: [],
    // Positions match the painted room (public/scenes/playplace.webp): castle, bridge and slide.
    zones: [
      { id: 'slide', kind: 'slide', x: 960, y: 300, w: 200, h: 200, snap: { x: 1065, y: 410 }, to: { x: 1390, y: 600 },
        // follows the curve of the painted slide
        path: [{ x: 1065, y: 410 }, { x: 1110, y: 460 }, { x: 1160, y: 530 }, { x: 1210, y: 600 }, { x: 1260, y: 660 }, { x: 1310, y: 690 }, { x: 1390, y: 600 }] },
      { id: 'tramp', kind: 'trampoline', x: 650, y: 540, w: 280, h: 340, snap: { x: 790, y: 580 } },
      { id: 'pit', kind: 'pit', x: 10, y: 520, w: 330, h: 380, snap: { x: 170, y: 700 } },
      { id: 'wall', kind: 'wall', x: 345, y: 150, w: 280, h: 380 },
    ],
    recipes: [],
    eat: {},
    start: {
      mermaid: { x: 520, y: 600 },
      items: [
        { kind: 'ball-red', x: 480, y: 860 },
        { kind: 'ball-blue', x: 1010, y: 860 },
        { kind: 'ball-yellow', x: 1200, y: 860 },
      ],
    },
  },
};
