// The Bubble Café / bakery. Scene is 1600 × 900; positions are in that space. Items are placed by their centre.
import type { PlaceDef } from './types';
import type { Mix } from '../../lib/town';

const COUNTER_Y = 418; // centre of an item standing on the counter
const SHELF_Y = 122;   // pantry shelf (top left)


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
  name: 'Bubble Café',
  welcome: 'Welcome to the Bubble Café!',
  npc: {
    name: 'Ollie the Octopus',
    x: 395, y: 205, w: 170, h: 250,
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
    { id: 'clock', x: 950, y: 205, w: 90, h: 90, say: 'Tick tock! It is snack time!', fx: 'notes' },
    { id: 'porthole', x: 640, y: 80, w: 240, h: 230, say: 'Hello, little fishies!', fx: 'bubbles' },
    { id: 'plant', x: 1470, y: 20, w: 110, h: 200, say: 'What a pretty plant!', fx: 'sparkle' },
    { id: 'menu', x: 1100, y: 60, w: 330, h: 200, say: 'Coffee, cakes, cookies and smoothies!', fx: 'notes' },
    { id: 'mugs', x: 700, y: 318, w: 170, h: 50, say: 'Clink clink! So many mugs!', fx: 'notes' },
    { id: 'lights', x: 20, y: 30, w: 540, h: 50, say: 'Twinkle twinkle!', fx: 'sparkle' },
  ],
  rules: {
    surfaces: [
      { x1: 40, x2: 630, y: SHELF_Y },
      { x1: 1110, x2: 1560, y: 345 },
      { x1: 40, x2: 810, y: COUNTER_Y },
      { x1: 1250, x2: 1450, y: 712 },
      { x1: 0, x2: 1600, y: 800 },
    ],
    swimMaxY: 600,
    floorY: 870,
    stations: [
      { id: 'machine', kind: 'coffee', x: 70, y: 280, w: 200, h: 200, slot: { x: 170, y: COUNTER_Y } },
      { id: 'oven', kind: 'oven', x: 860, y: 380, w: 220, h: 280, slot: { x: 970, y: 535 } },
      { id: 'blender', kind: 'blender', x: 575, y: 250, w: 110, h: 230, slot: { x: 630, y: 380 },
        multi: { max: 4, makes: 'smoothie', out: { x: 520, y: COUNTER_Y }, say: 'Whirrrr! A smoothie!' } },
    ],
    dispensers: [
      { id: 'ice', spawns: 'ice', x: 190, y: 222, w: 80, h: 64, out: { x: 230, y: 800 }, max: 6, say: 'Ice cubes!' },
      { id: 'cups', spawns: 'cup', x: 285, y: 300, w: 95, h: 180, out: { x: 330, y: 800 }, max: 6, say: 'A cup!' },
      { id: 'bowls', spawns: 'bowl', x: 690, y: 360, w: 115, h: 120, out: { x: 745, y: 800 }, max: 4, say: 'A mixing bowl!' },
      { id: 'eggs', spawns: 'egg', x: 540, y: 64, w: 90, h: 100, out: { x: 585, y: 800 }, max: 6, say: 'An egg!' },
      { id: 'strawberries', spawns: 'strawberry', x: 1125, y: 270, w: 100, h: 110, out: { x: 1175, y: 800 }, max: 6, say: 'A strawberry!' },
      { id: 'bananas', spawns: 'banana', x: 1235, y: 270, w: 100, h: 110, out: { x: 1285, y: 800 }, max: 6, say: 'A banana!' },
      { id: 'blueberries', spawns: 'blueberry', x: 1345, y: 270, w: 100, h: 110, out: { x: 1395, y: 800 }, max: 6, say: 'Blueberries!' },
      { id: 'oranges', spawns: 'orange', x: 1455, y: 270, w: 100, h: 110, out: { x: 1505, y: 800 }, max: 6, say: 'An orange!' },
      { id: 'case', spawns: 'donut', x: 1120, y: 430, w: 440, h: 210, out: { x: 1350, y: 712 }, max: 4, say: 'A donut!' },
    ],
    zones: [{ id: 'chairL', kind: 'seat', x: 1120, y: 620, w: 140, h: 270, snap: { x: 1190, y: 595 } }],
    customers: [{ id: 'pearl', name: 'Pearl', x: 1440, y: 455, w: 150, h: 300, look: { skin: 'cocoa', hairStyle: 'bun', hairColor: 'lilac', eyes: 'sparkly', eyeColor: 'green', tailStyle: 'flowy', tailColor: 'rose', acc: 'flower', pet: 'none' } }],
    trash: { x: 10, y: 760, w: 110, h: 135 },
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
      mermaid: { x: 560, y: 600 },
      items: [
        { kind: 'flour', x: 80, y: SHELF_Y, tool: true },
        { kind: 'sugar', x: 160, y: SHELF_Y, tool: true },
        { kind: 'chocolate', x: 240, y: SHELF_Y, tool: true },
        { kind: 'butter', x: 320, y: SHELF_Y, tool: true },
        { kind: 'milk', x: 400, y: SHELF_Y, tool: true },
        { kind: 'sprinkles', x: 480, y: SHELF_Y, tool: true },
        { kind: 'bowl', x: 500, y: COUNTER_Y, contents: [] },
        { kind: 'cup', x: 1350, y: 712 },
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
