import type { ComponentType } from 'react';
import { CafeBack, CafeFront } from './cafe';
import { PlayBack, PlayOver } from './playplace';
import { DinerBack, DinerFront } from './diner';
import { SalonBack, MIRROR } from './salon';
import { Crab, Octopus, Seahorse, Turtle } from '../npcs';

/** Drawing layers for each place: Back (walls), Npc, Front (counters), [things you move], Over. */
export type SceneArt = {
  Back: ComponentType; Front?: ComponentType; Over?: ComponentType; Npc: ComponentType<{ talking: boolean }>; bg: string;
  /** A mirror that shows the mermaid's reflection. */
  mirror?: { x: number; y: number; w: number; h: number };
};

export const SCENE_ART: Record<string, SceneArt> = {
  cafe: { Back: CafeBack, Front: CafeFront, Npc: Octopus, bg: '#bfeaf3' },
  playplace: { Back: PlayBack, Over: PlayOver, Npc: Turtle, bg: '#e6d8ff' },
  diner: { Back: DinerBack, Front: DinerFront, Npc: Crab, bg: '#fff4d6' },
  salon: { Back: SalonBack, Npc: Seahorse, bg: '#f1e4ff', mirror: MIRROR },
};
