import type { PlaceRules } from '../../lib/town';

export type Npc = { name: string; x: number; y: number; w: number; h: number; lines: string[] };

/** Everything about one play place except its drawings (those are in src/town/scenes). */
export type PlaceDef = { id: string; name: string; welcome: string; npc: Npc; rules: PlaceRules };
