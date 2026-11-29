// Everything the child can choose in Dress Up.
// The ORDER of options matters: the evil twin picks the option at the
// opposite end of each list. Ids must never change once shipped (saves use them).

export type CategoryType = 'color' | 'style' | 'pet';
export type Option = { id: string; label: string; value: string; cost?: number };
export type Category = { label: string; icon: string; type: CategoryType; options: Option[] };

const c = (id: string, value: string, label = id, cost?: number): Option => ({ id, label, value, cost });

export const CATEGORIES = {
  skin: { label: 'Skin', icon: '🎨', type: 'color', options: [
    c('porcelain', '#FFE3D3'), c('peach', '#F6CBA8'), c('honey', '#E2A982'),
    c('caramel', '#C68A5A'), c('cocoa', '#8D5A3B'), c('espresso', '#5E3A25'),
  ] },
  hairStyle: { label: 'Hair', icon: '💇‍♀️', type: 'style', options: [
    c('long', 'long', 'Long'), c('curly', 'curly', 'Curly'), c('pigtails', 'pigtails', 'Pigtails'),
    c('bob', 'bob', 'Bob'), c('bun', 'bun', 'Space Buns', 30), c('mega-waves', 'mega-waves', 'Mega Waves', 50),
  ] },
  hairColor: { label: 'Hair Color', icon: '🌈', type: 'color', options: [
    c('pink', '#F8B4D9'), c('lilac', '#CDB4F8'), c('mint', '#B4F0D6'), c('sky', '#B4D8F8'),
    c('lemon', '#FFF0A8'), c('peach', '#FFCBA8'), c('rainbow', 'rainbow', 'rainbow', 40),
    c('silver', '#E6E8F2', 'silver', 30), c('midnight', '#3B2C6B', 'midnight', 30),
  ] },
  eyes: { label: 'Eyes', icon: '👀', type: 'style', options: [
    c('round', 'round', 'Round'), c('sparkly', 'sparkly', 'Sparkly'),
    c('happy', 'happy', 'Happy'), c('big', 'big', 'Big', 20),
  ] },
  eyeColor: { label: 'Eye Color', icon: '💎', type: 'color', options: [
    c('blue', '#4A90D9'), c('green', '#3BAA7A'), c('brown', '#7A4A2A'),
    c('purple', '#8E5BD9'), c('teal', '#1FA6A6'), c('gold', '#D4A017', 'gold', 20),
  ] },
  tailStyle: { label: 'Tail', icon: '🧜‍♀️', type: 'style', options: [
    c('classic', 'classic', 'Classic'), c('flowy', 'flowy', 'Flowy'),
    c('butterfly', 'butterfly', 'Butterfly', 30), c('double-fins', 'double-fins', 'Double Fins', 40),
  ] },
  tailColor: { label: 'Tail Color', icon: '🐚', type: 'color', options: [
    c('seafoam', '#9EE6DC'), c('rose', '#F7B2C8'), c('lavender', '#C9B6F2'), c('sky', '#A8D4F5'),
    c('apricot', '#FFC9A3'), c('mint', '#B8F2C2'), c('rainbow', 'rainbow', 'rainbow', 50),
    c('gold', '#F2C94C', 'gold', 40), c('pearl', '#F4F0FA', 'pearl', 30),
  ] },
  acc: { label: 'Sparkles', icon: '👑', type: 'style', options: [
    c('none', 'none', 'None'), c('starfish', 'starfish', 'Starfish'), c('flower', 'flower', 'Flower'),
    c('bow', 'bow', 'Bow'), c('crown', 'crown', 'Crown', 30), c('pearl-tiara', 'pearl-tiara', 'Pearl Tiara', 40),
  ] },
  pet: { label: 'Pet', icon: '🐠', type: 'pet', options: [
    c('none', '', 'None'), c('fish', '🐠', 'Fish'), c('crab', '🦀', 'Crab', 20), c('turtle', '🐢', 'Turtle', 20),
    c('puffer', '🐡', 'Puffer Fish', 30), c('octopus', '🐙', 'Octopus', 30), c('dolphin', '🐬', 'Dolphin', 40),
  ] },
} satisfies Record<string, Category>;

export type CategoryId = keyof typeof CATEGORIES;
export const CATEGORY_IDS = Object.keys(CATEGORIES) as CategoryId[];
export type Look = Record<CategoryId, string>;

export const DEFAULT_LOOK: Look = Object.fromEntries(
  CATEGORY_IDS.map((k) => [k, CATEGORIES[k].options[0].id]),
) as Look;

export function findOption(cat: CategoryId, id: string): { option: Option; index: number } {
  const opts: Option[] = CATEGORIES[cat].options;
  const index = Math.max(0, opts.findIndex((o) => o.id === id));
  return { option: opts[index], index };
}

/** Key used in the child's "owned" list for a bought option. */
export const ownedKey = (cat: CategoryId, id: string) => `${cat}:${id}`;
