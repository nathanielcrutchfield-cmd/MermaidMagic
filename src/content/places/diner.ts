// The Diner: breakfast all day. Scene is 1600 × 900.
import type { PlaceDef } from './types';

const COUNTER_Y = 418;

export const DINER: PlaceDef = {
  id: 'diner',
  name: 'Sunny Side Diner',
  welcome: 'Welcome to the Sunny Side Diner!',
  npc: {
    name: 'Chef Pinchy',
    x: 600, y: 300, w: 210, h: 170,
    lines: [
      'Hi! I am Chef Pinchy! What do you want for breakfast?',
      'Put an egg in the frying pan!',
      'Pancake batter goes on the griddle!',
      'Bread in the toaster makes toast! Pop!',
      'Syrup on pancakes is my favorite!',
      'Fresh orange juice! Put a glass in the juicer!',
      'Coral is hungry! Bring her some breakfast!',
    ],
  },
  toys: [{ id: 'bell', x: 545, y: 380, w: 70, h: 70, say: 'Ding! Order up!', fx: 'notes' }],
  rules: {
    surfaces: [
      { x1: 40, x2: 800, y: COUNTER_Y },
      { x1: 1290, x2: 1470, y: 650 },
      { x1: 0, x2: 1600, y: 800 },
    ],
    swimMaxY: 600,
    floorY: 870,
    stations: [
      { id: 'stove', kind: 'stove', x: 60, y: 300, w: 190, h: 180, slot: { x: 155, y: 410 } },
      { id: 'griddle', kind: 'griddle', x: 265, y: 300, w: 180, h: 180, slot: { x: 355, y: 412 } },
      { id: 'toaster', kind: 'toaster', x: 455, y: 280, w: 95, h: 200, slot: { x: 500, y: 395 } },
      { id: 'juicer', kind: 'juicer', x: 1030, y: 320, w: 130, h: 200, slot: { x: 1095, y: 440 } },
    ],
    dispensers: [
      { id: 'fridge', spawns: 'egg', x: 840, y: 260, w: 165, h: 400, out: { x: 920, y: 800 }, max: 6, say: 'An egg!' },
      { id: 'breadbag', spawns: 'bread', x: 90, y: 90, w: 130, h: 90, out: { x: 160, y: 800 }, max: 6, say: 'Bread!' },
      { id: 'jug', spawns: 'pancake-batter', x: 260, y: 80, w: 100, h: 100, out: { x: 310, y: 800 }, max: 6, say: 'Pancake batter!' },
      { id: 'glasses', spawns: 'glass', x: 400, y: 90, w: 110, h: 90, out: { x: 455, y: 800 }, max: 6, say: 'A glass!' },
    ],
    zones: [{ id: 'boothL', kind: 'seat', x: 1170, y: 470, w: 130, h: 400, snap: { x: 1230, y: 560 } }],
    customers: [{ id: 'coral', name: 'Coral', x: 1465, y: 420, w: 150, h: 300, look: { skin: 'peach', hairStyle: 'pigtails', hairColor: 'sky', eyes: 'happy', eyeColor: 'blue', tailStyle: 'classic', tailColor: 'apricot', acc: 'bow', pet: 'none' } }],
    trash: { x: 10, y: 760, w: 110, h: 135 },
    recipes: [
      { station: 'stove', drop: 'egg', makes: 'egg-fried', time: 2600, say: 'Sizzle! A fried egg!' },
      { station: 'griddle', drop: 'pancake-batter', makes: 'pancakes', time: 2800, say: 'Flip! Pancakes!' },
      { station: 'toaster', drop: 'bread', makes: 'toast', time: 2200, say: 'Pop! Toast!' },
      { station: 'juicer', drop: 'glass', makes: 'juice', time: 1600, say: 'Orange juice!' },
      { target: 'pancakes', drop: 'syrup', makes: 'pancakes-syrup', say: 'Yummy syrup!' },
      { target: 'toast', drop: 'butter', makes: 'toast-butter', say: 'Buttery toast!' },
      { target: 'pancakes', drop: 'butter', makes: 'pancakes-butter', say: 'Butter on top!' },
      { target: 'pancakes-butter', drop: 'syrup', makes: 'pancakes-syrup', say: 'The best pancakes!' },
    ],
    eat: { 'egg-fried': null, pancakes: null, 'pancakes-syrup': null, 'pancakes-butter': null, toast: null, 'toast-butter': null, juice: 'glass' },
    start: {
      mermaid: { x: 700, y: 600 },
      items: [
        { kind: 'syrup', x: 655, y: COUNTER_Y, tool: true },
        { kind: 'butter', x: 735, y: COUNTER_Y, tool: true },
      ],
    },
  },
};
