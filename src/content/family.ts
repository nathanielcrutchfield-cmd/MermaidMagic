// The people (and pets) in the bubbles. Grown-ups rename them and pick a look in Grown-up Corner.
import type { Look } from './cosmetics';

/** look = one of FAMILY_LOOKS' ids. icon is kept for old saves only. */
export type FamilyMember = { id: string; name: string; look: string; icon?: string };

export type FamilyLook = {
  label: string;
  /** Merperson drawn with the mermaid parts; pets are drawn separately. */
  person?: { look: Partial<Look>; shortHair?: boolean; beard?: boolean };
  /** A sea pet, drawn with the same art as the town's sea life (PetArt kinds). */
  pet?: 'dolphin' | 'turtle' | 'axolotl' | 'octopus' | 'fish' | 'puffer' | 'crab';
};

export const FAMILY_LOOKS: Record<string, FamilyLook> = {
  mom: { label: 'Mom', person: { look: { size: 'grownup', skin: 'peach', hairStyle: 'long', hairColor: 'brown', eyes: 'lashes', eyeColor: 'green', top: 'bow', topColor: 'peach', tailColor: 'rose', mouth: 'smile', lipColor: 'coral', necklace: 'necklace-shell' } } },
  dad: { label: 'Dad', person: { look: { size: 'grownup', skin: 'peach', hairColor: 'brown', eyes: 'round', eyeColor: 'brown', brows: 'thick', top: 'tee', topColor: 'navy', tailColor: 'sky', tailStyle: 'flowy', mouth: 'grin', cheeks: 'none' }, shortHair: true, beard: true } },
  grandma: { label: 'Grandma', person: { look: { size: 'grownup', skin: 'peach', hairStyle: 'bob', hairColor: 'silver', eyes: 'happy', brows: 'arched', top: 'sweater', topColor: 'lavender', tailColor: 'lavender', mouth: 'smile', necklace: 'necklace-pearls', cheeks: 'rosy' } } },
  grandpa: { label: 'Grandpa', person: { look: { size: 'grownup', skin: 'peach', hairColor: 'silver', eyes: 'happy', brows: 'thick', top: 'sweater', topColor: 'mint', tailColor: 'seafoam', mouth: 'smile', cheeks: 'rosy' }, shortHair: true, beard: true } },
  sister: { label: 'Sister', person: { look: { size: 'kid', skin: 'peach', hairStyle: 'pigtails', hairColor: 'blonde', eyes: 'sparkly', eyeColor: 'blue', top: 'star', topColor: 'pink', tailColor: 'apricot', mouth: 'grin', cheeks: 'freckles' } } },
  brother: { label: 'Brother', person: { look: { size: 'kid', skin: 'peach', hairColor: 'black', eyes: 'round', eyeColor: 'brown', brows: 'thick', top: 'tee', topColor: 'red', tailColor: 'mint', tailStyle: 'flowy', mouth: 'tongue', cheeks: 'blush' }, shortHair: true } },
  baby: { label: 'Baby', person: { look: { size: 'baby', skin: 'peach', hairStyle: 'curly', hairColor: 'lemon', eyes: 'big', eyeColor: 'blue', top: 'tee', topColor: 'sky', tailColor: 'sky', mouth: 'o', cheeks: 'rosy' } } },
  dolphin: { label: 'Pet Dolphin', pet: 'dolphin' },
  turtle: { label: 'Pet Sea Turtle', pet: 'turtle' },
  axolotl: { label: 'Pet Axolotl', pet: 'axolotl' },
  octopus: { label: 'Pet Octopus', pet: 'octopus' },
  fish: { label: 'Pet Clownfish', pet: 'fish' },
  puffer: { label: 'Pet Pufferfish', pet: 'puffer' },
  crab: { label: 'Pet Crab', pet: 'crab' },
};
export const FAMILY_LOOK_IDS = Object.keys(FAMILY_LOOKS);

const FROM_ICON: Record<string, string> = { '👩': 'mom', '👨': 'dad', '👵': 'grandma', '👴': 'grandpa', '👧': 'sister', '👦': 'brother', '👶': 'baby', '🐶': 'dolphin', '🐱': 'axolotl' };
/** Looks that were removed, and what replaces them. */
export const RENAMED_LOOKS: Record<string, string> = { puppy: 'dolphin', kitty: 'axolotl' };
/** Old saves had an emoji; pick the matching look. */
export const lookFromIcon = (icon?: string) => FROM_ICON[icon ?? ''] ?? 'mom';

export const DEFAULT_FAMILY: FamilyMember[] = [
  { id: 'f0', name: 'Mom', look: 'mom' },
  { id: 'f1', name: 'Dad', look: 'dad' },
  { id: 'f2', name: 'Grandma', look: 'grandma' },
  { id: 'f3', name: 'Splash', look: 'dolphin' },
];
