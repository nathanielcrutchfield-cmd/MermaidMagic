// The town map: every place, where it sits, and whether it is open yet.
import { CAFE } from './cafe';
import { PLAYPLACE } from './playplace';
import { DINER } from './diner';
import { SALON } from './salon';
import { BOUTIQUE } from './boutique';
import type { PlaceDef } from './types';

export type RoofKind = 'shell' | 'dome' | 'wave' | 'peak' | 'tent';
export type MapPlace = { id: string; name: string; icon: string; color: string; roof: RoofKind; roofColor: string; x: number; open: boolean };

/** The map is MAP_W × 900. Places sit along the sea-floor road. */
export const MAP_W = 4100;
export const MAP_PLACES: MapPlace[] = [
  { id: 'home', name: 'Pearl Home', icon: '🐚', color: '#ffd6e7', roof: 'shell', roofColor: '#ff9ec4', x: 120, open: false },
  { id: 'cafe', name: 'Bubble Café', icon: '☕', color: '#ffe3c2', roof: 'dome', roofColor: '#ff8fab', x: 560, open: true },
  { id: 'salon', name: 'Hair Salon', icon: '💇‍♀️', color: '#e8dcff', roof: 'wave', roofColor: '#b48cff', x: 1000, open: true },
  { id: 'playplace', name: 'Play Place', icon: '🛝', color: '#d6f5ff', roof: 'tent', roofColor: '#ffcf4d', x: 1440, open: true },
  { id: 'diner', name: 'Diner', icon: '🥞', color: '#fff1b8', roof: 'peak', roofColor: '#ff7a6b', x: 1880, open: true },
  { id: 'school', name: 'School', icon: '📚', color: '#ffd9c7', roof: 'peak', roofColor: '#7fc8ff', x: 2320, open: false },
  { id: 'bowling', name: 'Bowling', icon: '🎳', color: '#d9ffe8', roof: 'dome', roofColor: '#4fd1a5', x: 2760, open: false },
  { id: 'bikepark', name: 'Bike Park', icon: '🛹', color: '#ffe0f0', roof: 'tent', roofColor: '#ff6fae', x: 3200, open: false },
  { id: 'boutique', name: 'Boutique', icon: '👗', color: '#d6fff4', roof: 'wave', roofColor: '#ff8fc0', x: 3640, open: true },
];

export const PLACES: Record<string, PlaceDef> = { cafe: CAFE, playplace: PLAYPLACE, diner: DINER, salon: SALON, boutique: BOUTIQUE };
