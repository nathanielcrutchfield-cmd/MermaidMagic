// The Diner: breakfast all day. Scene is 1600 × 900.
import type { PlaceDef } from './types';
import type { Mix } from '../../lib/town';

const bread = (rest: string[], makes: string, say: string): Mix[] => [{ needs: ['bread', ...rest], makes, say }, { needs: ['toast', ...rest], makes, say }];

/** Plate recipes: put food on a plate, tap it to build. Bigger matches win. */
export const PLATE_MIXES: Mix[] = [
  ...bread(['ham', 'cheese'], 'sandwich-ham', 'A ham and cheese sandwich!'),
  ...bread(['egg-fried'], 'sandwich-egg', 'An egg sandwich!'),
  ...bread(['lettuce', 'tomato'], 'sandwich-veggie', 'A veggie sandwich!'),
  ...bread(['cheese'], 'sandwich-cheese', 'A cheese sandwich!'),
  ...bread(['ham'], 'sandwich-ham', 'A ham sandwich!'),
  { needs: ['lettuce', 'tomato'], makes: 'salad', say: 'A yummy salad!' },
  { needs: ['lettuce'], makes: 'salad', say: 'A crunchy salad!' },
];

const COUNTER_Y = 422;

export const DINER: PlaceDef = {
  id: 'diner',
  // Coral's order tickets. Short, readable words; each one can be made in the diner.
  orders: [
    { kind: 'egg-fried', text: 'A fried egg, please!' },
    { kind: 'toast', text: 'Toast, please!' },
    { kind: 'toast-butter', text: 'Toast with butter, please!' },
    { kind: 'pancakes', text: 'Pancakes, please!' },
    { kind: 'pancakes-syrup', text: 'Pancakes with syrup, please!' },
    { kind: 'juice', text: 'Orange juice, please!' },
    { kind: 'milk-glass', text: 'A glass of milk, please!' },
    { kind: 'sandwich-cheese', text: 'A cheese sandwich, please!' },
    { kind: 'sandwich-ham', text: 'A ham sandwich, please!' },
    { kind: 'grilled-cheese', text: 'Grilled cheese, please!' },
    { kind: 'salad', text: 'A salad, please!' },
    { kind: 'sandwich-veggie', text: 'A veggie sandwich, please!' },
  ],
  name: 'Sunny Side Diner',
  welcome: 'Welcome to the Sunny Side Diner!',
  npc: {
    name: 'Chef Pinchy',
    x: 1395, y: 292, w: 205, h: 166,
    lines: [
      'Hi! I am Chef Pinchy! What do you want for breakfast?',
      'Put an egg in the frying pan!',
      'Pancake batter goes on the griddle!',
      'Bread in the toaster makes toast! Pop!',
      'Syrup on pancakes is my favorite!',
      'Fresh orange juice! Put a glass in the juicer!',
      'Coral is hungry! Bring her some breakfast!',
      'Open the fridge! There is cheese, ham, milk and more!',
      'Put bread, ham and cheese on a plate, then tap it for a sandwich!',
      'A cheese sandwich on the griddle makes grilled cheese!',
      'Tap any food to eat it! Yum!',
    ],
  },
  toys: [
    { id: 'bell', x: 220, y: 400, w: 70, h: 60, say: 'Ding! Order up!', fx: 'notes' },
    { id: 'windows', x: 100, y: 220, w: 740, h: 190, say: 'Look! Fishies swimming by!', fx: 'bubbles' },
    { id: 'porthole', x: 890, y: 190, w: 190, h: 180, say: 'A round window!', fx: 'bubbles' },
    { id: 'lampL', x: 40, y: 60, w: 190, h: 110, say: 'A shell lamp!', fx: 'sparkle' },
    { id: 'lampR', x: 1410, y: 60, w: 180, h: 110, say: 'A shell lamp!', fx: 'sparkle' },
    { id: 'shell', x: 1220, y: 120, w: 160, h: 110, say: 'Sunny Side Diner! Best breakfast in the sea!', fx: 'sparkle' },
  ],
  cabinets: [{
    id: 'fridge', name: 'fridge', x: 10, y: 380, w: 155, h: 380, color: '#a8ecd6', out: { x: 250, y: 860 },
    shelves: [
      [{ kind: 'milk', say: 'Milk!' }, { kind: 'egg', say: 'An egg!' }],
      [{ kind: 'cheese', say: 'Cheese!' }, { kind: 'ham', say: 'Ham!' }],
      [{ kind: 'lettuce', say: 'Lettuce!' }, { kind: 'tomato', say: 'A tomato!' }],
      [{ kind: 'strawberry', say: 'A strawberry!' }, { kind: 'orange', say: 'An orange!' }],
    ],
  }],
  rules: {
    // Positions match the painted room (public/scenes/diner.webp).
    surfaces: [
      { x1: 1140, x2: 1395, y: 252 },
      { x1: 1140, x2: 1395, y: 344 },
      { x1: 840, x2: 1600, y: COUNTER_Y },
      { x1: 140, x2: 370, y: 455 },
      { x1: 580, x2: 790, y: 455 },
      { x1: 0, x2: 1600, y: 860 },
    ],
    swimMaxY: 640,
    floorY: 890,
    stations: [
      { id: 'stove', kind: 'stove', x: 855, y: 350, w: 150, h: 115, slot: { x: 930, y: 425 } },
      { id: 'griddle', kind: 'griddle', x: 1010, y: 350, w: 155, h: 115, slot: { x: 1088, y: 425 } },
      { id: 'toaster', kind: 'toaster', x: 1170, y: 330, w: 95, h: 135, slot: { x: 1217, y: 405 } },
      { id: 'juicer', kind: 'juicer', x: 1272, y: 300, w: 105, h: 165, slot: { x: 1324, y: 420 } },
    ],
    dispensers: [
      { id: 'breadbag', spawns: 'bread', x: 1145, y: 196, w: 90, h: 60, out: { x: 1050, y: 860 }, max: 6, say: 'Bread!' },
      { id: 'jug', spawns: 'pancake-batter', x: 1245, y: 184, w: 66, h: 72, out: { x: 1120, y: 860 }, max: 6, say: 'Pancake batter!' },
      { id: 'glasses', spawns: 'glass', x: 1318, y: 206, w: 74, h: 50, out: { x: 1190, y: 860 }, max: 6, say: 'A glass!' },
      { id: 'plates', spawns: 'plate', x: 1145, y: 318, w: 110, h: 34, out: { x: 1260, y: 860 }, max: 4, say: 'A plate!' },
    ],
    zones: [{ id: 'booth2', kind: 'seat', x: 470, y: 380, w: 180, h: 260, snap: { x: 560, y: 470 } }],
    customers: [{ id: 'coral', name: 'Coral', x: 735, y: 300, w: 150, h: 300, look: { skin: 'peach', hairStyle: 'pigtails', hairColor: 'sky', eyes: 'happy', eyeColor: 'blue', tailStyle: 'classic', tailColor: 'apricot', acc: 'bow', pet: 'none' } }],
    trash: { x: 760, y: 775, w: 100, h: 122 },
    ingredients: ['bread', 'toast', 'cheese', 'ham', 'lettuce', 'tomato', 'egg-fried'],
    containers: ['plate'],
    mixes: PLATE_MIXES,
    mixFallback: { makes: 'snack-plate', say: 'A silly snack plate!' },
    recipes: [
      { station: 'griddle', drop: 'sandwich-cheese', makes: 'grilled-cheese', time: 2400, say: 'Sizzle! Grilled cheese!' },
      { target: 'glass', drop: 'milk', makes: 'milk-glass', say: 'A glass of milk!' },
      { station: 'stove', drop: 'egg', makes: 'egg-fried', time: 2600, say: 'Sizzle! A fried egg!' },
      { station: 'griddle', drop: 'pancake-batter', makes: 'pancakes', time: 2800, say: 'Flip! Pancakes!' },
      { station: 'toaster', drop: 'bread', makes: 'toast', time: 2200, say: 'Pop! Toast!' },
      { station: 'juicer', drop: 'glass', makes: 'juice', time: 1600, say: 'Orange juice!' },
      { target: 'pancakes', drop: 'syrup', makes: 'pancakes-syrup', say: 'Yummy syrup!' },
      { target: 'toast', drop: 'butter', makes: 'toast-butter', say: 'Buttery toast!' },
      { target: 'pancakes', drop: 'butter', makes: 'pancakes-butter', say: 'Butter on top!' },
      { target: 'pancakes-butter', drop: 'syrup', makes: 'pancakes-syrup', say: 'The best pancakes!' },
    ],
    eat: {
      'egg-fried': null, pancakes: null, 'pancakes-syrup': null, 'pancakes-butter': null, toast: null, 'toast-butter': null, juice: 'glass',
      'milk-glass': 'glass', milk: null, cheese: null, ham: null, tomato: null, lettuce: null, strawberry: null, orange: null,
      'sandwich-ham': 'plate', 'sandwich-egg': 'plate', 'sandwich-veggie': 'plate', 'sandwich-cheese': 'plate', 'grilled-cheese': 'plate', salad: 'plate', 'snack-plate': 'plate',
    },
    start: {
      mermaid: { x: 400, y: 640 },
      items: [
        { kind: 'syrup', x: 1290, y: 344, tool: true },
        { kind: 'butter', x: 1355, y: 344, tool: true },
        { kind: 'plate', x: 690, y: 455, contents: [] },
      ],
    },
  },
};
