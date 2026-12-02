// The Bubble Café / bakery. Scene is 1600 × 900; positions are in that space. Items are placed by their centre.
import type { PlaceDef } from './types';
import type { Mix } from '../../lib/town';

const COUNTER_Y = 520; // centre of an item standing on the counter
const SHELF_Y = 214;   // top shelves (left and right)
const SHELF2_Y = 336;  // second shelves


/** Bowl recipes: put these in a bowl, stir (or bake). The biggest match wins; anything else is a surprise. */
export const BAKING_MIXES: Mix[] = [
  { needs: ['flour', 'egg', 'milk', 'chocolate'], makes: 'batter-choc', say: 'Chocolate cake batter!' },
  { needs: ['flour', 'butter', 'milk', 'chocolate'], makes: 'batter-choc', say: 'Chocolate cake batter!' },
  { needs: ['flour', 'egg', 'milk', 'strawberry'], makes: 'batter-straw', say: 'Strawberry cake batter!' },
  { needs: ['flour', 'butter', 'milk', 'strawberry'], makes: 'batter-straw', say: 'Strawberry cake batter!' },
  { needs: ['flour', 'egg', 'butter'], makes: 'batter-cake', say: 'Cake batter!' },
  { needs: ['flour', 'egg', 'milk'], makes: 'batter-cake', say: 'Cake batter!' },
  { needs: ['flour', 'butter', 'milk'], makes: 'batter-cake', say: 'Cake batter!' },
  { needs: ['flour', 'butter', 'sugar', 'chocolate'], makes: 'dough-choc', say: 'Chocolate chip cookie dough!' },
  { needs: ['flour', 'butter', 'sugar'], makes: 'dough-cookie', say: 'Cookie dough!' },
  { needs: ['flour', 'egg', 'blueberry'], makes: 'batter-muffin', say: 'Blueberry muffin batter!' },
  { needs: ['flour', 'egg', 'sugar'], makes: 'batter', say: 'Cupcake batter!' },
];

export const CAFE: PlaceDef = {
  id: 'cafe',
  smoothies: [['strawberry', 'milk', 'ice'], ['banana', 'blueberry', 'milk'], ['orange', 'banana', 'ice'], ['strawberry', 'banana', 'ice']],
  name: 'Ocean Café',
  welcome: 'Welcome to the Ocean Café!',
  npc: {
    name: 'Ollie the Octopus',
    x: 705, y: 322, w: 204, h: 260,
    lines: [
      'Hi! I can bake with eight arms at once!',
      'Put flour, eggs and milk in a bowl, then into the oven for a cake!',
      'Add chocolate to make it a chocolate cake!',
      'Flour, butter and sugar make cookies!',
      'Drop fruit in the smoothie maker, then tap it!',
      'Strawberries, milk and ice make a yummy smoothie!',
      'Look in the cookbook for recipes!',
      'Pearl is hungry! Bring her something yummy!',
    ],
  },
  toys: [
    { id: 'sign', x: 520, y: 50, w: 560, h: 130, say: 'Ocean Café! Yummy treats!', fx: 'sparkle' },
    { id: 'menu', x: 490, y: 240, w: 620, h: 210, say: 'Coffee, cakes, cookies and smoothies!', fx: 'notes' },
    { id: 'lightsL', x: 20, y: 30, w: 480, h: 90, say: 'Twinkle twinkle!', fx: 'sparkle' },
    { id: 'lightsR', x: 1110, y: 30, w: 470, h: 90, say: 'Twinkle twinkle!', fx: 'sparkle' },
    { id: 'coral', x: 1400, y: 610, w: 200, h: 120, say: 'Pretty coral!', fx: 'bubbles' },
  ],
  rules: {
    // Positions match the painted room (public/scenes/cafe.webp).
    surfaces: [
      { x1: 30, x2: 370, y: SHELF_Y },
      { x1: 30, x2: 355, y: SHELF2_Y },
      { x1: 1230, x2: 1570, y: SHELF_Y },
      { x1: 1245, x2: 1570, y: SHELF2_Y },
      { x1: 330, x2: 1270, y: COUNTER_Y },
      { x1: 0, x2: 1600, y: 845 },
    ],
    swimMaxY: 640,
    floorY: 885,
    stations: [
      { id: 'machine', kind: 'coffee', x: 350, y: 365, w: 175, h: 200, slot: { x: 437, y: COUNTER_Y } },
      { id: 'oven', kind: 'oven', x: 1080, y: 390, w: 180, h: 175, slot: { x: 1170, y: 497 } },
      { id: 'blender', kind: 'blender', x: 545, y: 370, w: 90, h: 195, slot: { x: 590, y: 480 },
        multi: { max: 4, makes: 'smoothie', out: { x: 690, y: COUNTER_Y }, say: 'Whirrrr! A smoothie!' } },
    ],
    dispensers: [
      { id: 'eggs', spawns: 'egg', x: 205, y: 286, w: 110, h: 58, out: { x: 1010, y: COUNTER_Y }, max: 6, say: 'An egg!' },
      ...(['strawberry', 'banana', 'blueberry', 'orange'] as const).map((f, i) => ({
        id: `crate-${f}`, spawns: f, x: 1240 + i * 82, y: 150, w: 80, h: 110, out: { x: 1290 + i * 30, y: 845 }, max: 6,
        say: { strawberry: 'A strawberry!', banana: 'A banana!', blueberry: 'Blueberries!', orange: 'An orange!' }[f],
      })),
      { id: 'cups', spawns: 'cup', x: 1250, y: 270, w: 70, h: 112, out: { x: 860, y: COUNTER_Y }, max: 6, say: 'A cup!' },
      { id: 'bowls', spawns: 'bowl', x: 1325, y: 300, w: 92, h: 82, out: { x: 940, y: COUNTER_Y }, max: 4, say: 'A mixing bowl!' },
      { id: 'ice', spawns: 'ice', x: 1422, y: 306, w: 70, h: 76, out: { x: 790, y: COUNTER_Y }, max: 6, say: 'Ice cubes!' },
      { id: 'case', spawns: 'donut', x: 1496, y: 284, w: 74, h: 98, out: { x: 1060, y: COUNTER_Y }, max: 4, say: 'A donut!' },
    ],
    zones: [],
    customers: [{ id: 'pearl', name: 'Pearl', x: 1430, y: 490, w: 150, h: 300, look: { skin: 'cocoa', hairStyle: 'bun', hairColor: 'lilac', eyes: 'sparkly', eyeColor: 'green', tailStyle: 'flowy', tailColor: 'rose', acc: 'flower', pet: 'none' } }],
    trash: { x: 205, y: 775, w: 100, h: 122 },
    ingredients: ['flour', 'sugar', 'butter', 'milk', 'egg', 'chocolate', 'sprinkles', 'strawberry', 'banana', 'blueberry', 'orange', 'ice'],
    containers: ['bowl'],
    mixes: BAKING_MIXES,
    mixFallback: { makes: 'batter-mystery', say: 'A mystery mix! What will it bake into?' },
    recipes: [
      { station: 'coffee', drop: 'cup', makes: 'coffee', time: 2200, say: 'Fresh coffee!' },
      { station: 'coffee', drop: 'coffee', makes: 'coffee', time: 600 },
      { target: 'coffee', drop: 'milk', makes: 'latte', say: 'A latte!' },
      { target: 'latte', drop: 'sprinkles', makes: 'latte-sprinkles', say: 'Fancy!' },
      { station: 'oven', drop: 'batter', makes: 'cupcake', time: 3000, say: 'Ding! Cupcakes!' },
      { station: 'oven', drop: 'batter-cake', makes: 'cake', time: 3500, say: 'Ding! A cake!' },
      { station: 'oven', drop: 'batter-choc', makes: 'cake-choc', time: 3500, say: 'Ding! A chocolate cake!' },
      { station: 'oven', drop: 'batter-straw', makes: 'cake-straw', time: 3500, say: 'Ding! A strawberry cake!' },
      { station: 'oven', drop: 'dough-cookie', makes: 'cookies', time: 3000, say: 'Ding! Cookies!' },
      { station: 'oven', drop: 'dough-choc', makes: 'cookies-choc', time: 3000, say: 'Ding! Chocolate chip cookies!' },
      { station: 'oven', drop: 'batter-muffin', makes: 'muffins', time: 3000, say: 'Ding! Blueberry muffins!' },
      { station: 'oven', drop: 'batter-mystery', makes: 'muffin-surprise', time: 3000, say: 'Ding! A surprise muffin!' },
      { target: 'cupcake', drop: 'sprinkles', makes: 'cupcake-sprinkles', say: 'Sprinkles!' },
      { target: 'cake', drop: 'sprinkles', makes: 'cake-sprinkles', say: 'Sprinkle cake!' },
      { target: 'cake', drop: 'strawberry', makes: 'cake-straw', say: 'Strawberries on top!' },
      { target: 'donut', drop: 'sprinkles', makes: 'donut-sprinkles', say: 'Sprinkle donut!' },
    ],
    eat: {
      coffee: 'cup', latte: 'cup', 'latte-sprinkles': 'cup', smoothie: null,
      cupcake: null, 'cupcake-sprinkles': null, donut: null, 'donut-sprinkles': null,
      cake: null, 'cake-choc': null, 'cake-straw': null, 'cake-sprinkles': null, cookies: null, 'cookies-choc': null, muffins: null, 'muffin-surprise': null,
      strawberry: null, banana: null, blueberry: null, orange: null,
    },
    start: {
      mermaid: { x: 200, y: 600 },
      items: [
        { kind: 'flour', x: 70, y: SHELF_Y, tool: true },
        { kind: 'sugar', x: 150, y: SHELF_Y, tool: true },
        { kind: 'chocolate', x: 230, y: SHELF_Y, tool: true },
        { kind: 'butter', x: 315, y: SHELF_Y, tool: true },
        { kind: 'milk', x: 65, y: SHELF2_Y, tool: true },
        { kind: 'sprinkles', x: 145, y: SHELF2_Y, tool: true },
        { kind: 'bowl', x: 760, y: COUNTER_Y, contents: [] },
      ],
    },
  },
};


/** Smoothie ideas shown in the cookbook (any fruit mix works in the smoothie maker). */
export const SMOOTHIE_IDEAS: string[][] = [
  ['strawberry', 'milk', 'ice'],
  ['banana', 'blueberry', 'milk'],
  ['orange', 'banana', 'ice'],
  ['strawberry', 'banana', 'ice'],
];
