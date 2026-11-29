import type { ComponentType } from 'react';
import { CafeBack, CafeFront } from './cafe';
import { PlayBack, PlayOver } from './playplace';
import { Octopus, Turtle } from '../npcs';

/** Drawing layers for each place: Back (walls), Npc, Front (counters), [things you move], Over. */
export type SceneArt = { Back: ComponentType; Front?: ComponentType; Over?: ComponentType; Npc: ComponentType<{ talking: boolean }>; bg: string };

export const SCENE_ART: Record<string, SceneArt> = {
  cafe: { Back: CafeBack, Front: CafeFront, Npc: Octopus, bg: '#bfeaf3' },
  playplace: { Back: PlayBack, Over: PlayOver, Npc: Turtle, bg: '#e6d8ff' },
};
