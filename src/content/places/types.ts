import type { PlaceRules } from '../../lib/town';

export type Npc = { name: string; x: number; y: number; w: number; h: number; lines: string[] };

/** Things you tap just for fun (a bell, a wash basin…). */
export type Toy = { id: string; x: number; y: number; w: number; h: number; say: string; fx: 'notes' | 'bubbles' | 'sparkle' | 'hearts' };

/** One order ticket. */
export type Order = { kind: string; text: string };

/** A fridge or cupboard: tap to open, tap what's inside to take one out. */
export type Cabinet = { id: string; name: string; x: number; y: number; w: number; h: number; color: string; out: { x: number; y: number }; shelves: { kind: string; say: string }[][] };

/** Everything about one play place except its drawings (those are in src/town/scenes). */
export type PlaceDef = {
  id: string; name: string; welcome: string; npc: Npc; rules: PlaceRules; toys?: Toy[]; cabinets?: Cabinet[];
  /** Order tickets the mermaid friend asks for: what to make and the words on the ticket. */
  orders?: Order[];
  /** Smoothie examples for the cookbook. */
  smoothies?: string[][];
};
