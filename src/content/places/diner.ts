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

const COUNTER_Y = 418;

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
    x: 600, y: 300, w: 210, h: 170,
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
    { id: 'bell', x: 545, y: 380, w: 70, h: 70, say: 'Ding! Order up!', fx: 'notes' },
    { id: 'window', x: 1110, y: 90, w: 440, h: 230, say: 'Look! Fishies swimming by!', fx: 'bubbles' },
    { id: 'neon', x: 610, y: 50, w: 410, h: 120, say: 'Sunny Side Diner! Best breakfast in the sea!', fx: 'sparkle' },
    { id: 'clock', x: 540, y: 200, w: 70, h: 70, say: 'Tick tock! Breakfast o clock!', fx: 'notes' },
    { id: 'poster1', x: 1132, y: 344, w: 94, h: 86, say: 'A yummy milkshake!', fx: 'hearts' },
    { id: 'juicerTop', x: 1040, y: 320, w: 110, h: 50, say: 'Juicy oranges!', fx: 'sparkle' },
  ],
  cabinets: [{
    id: 'fridge', name: 'fridge', x: 840, y: 260, w: 165, h: 400, color: '#9fe6d0', out: { x: 922, y: 800 },
    shelves: [
      [{ kind: 'milk', say: 'Milk!' }, { kind: 'egg', say: 'An egg!' }],
      [{ kind: 'cheese', say: 'Cheese!' }, { kind: 'ham', say: 'Ham!' }],
      [{ kind: 'lettuce', say: 'Lettuce!' }, { kind: 'tomato', say: 'A tomato!' }],
      [{ kind: 'strawberry', say: 'A strawberry!' }, { kind: 'orange', say: 'An orange!' }],
    ],
  }],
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
      { id: 'plates', spawns: 'plate', x: 870, y: 200, w: 105, h: 60, out: { x: 760, y: 800 }, max: 4, say: 'A plate!' },
      { id: 'breadbag', spawns: 'bread', x: 90, y: 90, w: 130, h: 90, out: { x: 160, y: 800 }, max: 6, say: 'Bread!' },
      { id: 'jug', spawns: 'pancake-batter', x: 260, y: 80, w: 100, h: 100, out: { x: 310, y: 800 }, max: 6, say: 'Pancake batter!' },
      { id: 'glasses', spawns: 'glass', x: 400, y: 90, w: 110, h: 90, out: { x: 455, y: 800 }, max: 6, say: 'A glass!' },
    ],
    zones: [{ id: 'boothL', kind: 'seat', x: 1170, y: 470, w: 130, h: 400, snap: { x: 1230, y: 560 } }],
    customers: [{ id: 'coral', name: 'Coral', x: 1465, y: 420, w: 150, h: 300, look: { skin: 'peach', hairStyle: 'pigtails', hairColor: 'sky', eyes: 'happy', eyeColor: 'blue', tailStyle: 'classic', tailColor: 'apricot', acc: 'bow', pet: 'none' } }],
    trash: { x: 10, y: 760, w: 110, h: 135 },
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
      mermaid: { x: 700, y: 600 },
      items: [
        { kind: 'syrup', x: 655, y: COUNTER_Y, tool: true },
        { kind: 'butter', x: 735, y: COUNTER_Y, tool: true },
        { kind: 'plate', x: 1380, y: 650, contents: [] },
      ],
    },
  },
};
