import type { PlaceRules } from '../../lib/town';

export type Npc = { name: string; x: number; y: number; w: number; h: number; lines: string[] };

/** Things you tap just for fun (a bell, a wash basin…). */
export type Toy = { id: string; x: number; y: number; w: number; h: number; say: string; fx: 'notes' | 'bubbles' | 'sparkle' };

/** Everything about one play place except its drawings (those are in src/town/scenes). */
export type PlaceDef = { id: string; name: string; welcome: string; npc: Npc; rules: PlaceRules; toys?: Toy[] };
