import type { ComponentType } from 'react';
import { CafePhotoBack, CafePhotoFront } from './cafePhoto';
import { PlayPhotoBack, PlayPhotoOver } from './playPhoto';
import { DinerPhotoBack, DinerPhotoFront } from './dinerPhoto';
import { SalonPhotoBack, SALON_MIRROR } from './salonPhoto';
import { BoutiquePhotoBack, BOUTIQUE_PHOTO_MIRROR } from './boutiquePhoto';
import { Crab, Jellyfish, Octopus, Seahorse, Turtle } from '../npcs';

/** Drawing layers for each place: Back (walls), Npc, Front (counters), [things you move], Over. */
export type SceneArt = {
  Back: ComponentType; Front?: ComponentType; Over?: ComponentType; Npc: ComponentType<{ talking: boolean }>; bg: string;
  /** A mirror that shows the mermaid's reflection. */
  mirror?: { x: number; y: number; w: number; h: number };
  /** Nate's painted background (file in public/scenes/). */
  photo?: string;
  /** Nate's painted character (public/characters/NAME.webp and NAME-talk.webp). */
  npcPhoto?: string;
  /** Where the oven window glows while baking. */
  ovenGlow?: { x: number; y: number; w: number; h: number };
};

export const SCENE_ART: Record<string, SceneArt> = {
  cafe: { Back: CafePhotoBack, Front: CafePhotoFront, Npc: Octopus, bg: '#e9dcff', photo: 'cafe.webp', ovenGlow: { x: 1110, y: 444, w: 120, h: 88 }, npcPhoto: 'ollie' },
  playplace: { Back: PlayPhotoBack, Over: PlayPhotoOver, Npc: Turtle, bg: '#e9dcff', photo: 'playplace.webp', npcPhoto: 'shelly' },
  diner: { Back: DinerPhotoBack, Front: DinerPhotoFront, Npc: Crab, bg: '#e9dcff', photo: 'diner.webp', npcPhoto: 'pinchy' },
  salon: { Back: SalonPhotoBack, Npc: Seahorse, bg: '#e9dcff', mirror: SALON_MIRROR, photo: 'salon.webp', npcPhoto: 'stella' },
  boutique: { Back: BoutiquePhotoBack, Npc: Jellyfish, bg: '#e9dcff', mirror: BOUTIQUE_PHOTO_MIRROR, photo: 'boutique.webp', npcPhoto: 'jade' },
};
