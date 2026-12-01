// Everything the child can choose in Dress Up.
// The ORDER of options matters: the evil twin picks the option at the
// opposite end of each list. Ids must never change once shipped (saves use them).
// cost = shells to unlock (no cost = free).

export type CategoryType = 'color' | 'style' | 'pet';
export type Option = { id: string; label: string; value: string; cost?: number };
/** preview = which part of her the option picture zooms in on. pair = colour list shown beside it. */
export type Preview = 'full' | 'face' | 'head' | 'body' | 'tail' | 'neck' | 'fins';
export type Category = { label: string; icon: string; type: CategoryType; options: Option[]; preview?: Preview; pair?: string; paired?: boolean; twinKeeps?: boolean };

const c = (id: string, value: string, label = id, cost?: number): Option => ({ id, label, value, cost });
const s = (id: string, label: string, cost?: number): Option => ({ id, label, value: id, cost });

/** Clothing colours (tops). */
const CLOTH = [c('pink', '#FFB3D1'), c('lavender', '#CDB4F8'), c('mint', '#B4F0D6'), c('sky', '#A8D4F5'), c('lemon', '#FFF0A8'),
  c('peach', '#FFCBA8'), c('white', '#FFFFFF'), c('red', '#FF6B6B'), c('purple', '#9B6BE0'), c('navy', '#4A5BA8')];

export const CATEGORIES = {
  size: { label: 'Size', icon: '📏', type: 'style', preview: 'full', twinKeeps: true, options: [s('kid', 'Kid'), s('baby', 'Baby'), s('grownup', 'Grown-up')] },
  skin: { label: 'Skin', icon: '🎨', type: 'color', twinKeeps: true, options: [
    c('porcelain', '#FFE3D3'), c('peach', '#F6CBA8'), c('honey', '#E2A982'), c('olive', '#C9A27A'),
    c('caramel', '#C68A5A'), c('cocoa', '#8D5A3B'), c('espresso', '#5E3A25'),
    c('lavender', '#E2D4FF', 'lavender', 30), c('aqua', '#C4F1F2', 'aqua', 30), c('blush', '#FFD1E3', 'blush', 30),
  ] },
  eyes: { label: 'Eyes', icon: '👀', type: 'style', preview: 'face', pair: 'eyeColor', options: [
    s('round', 'Round'), s('sparkly', 'Sparkly'), s('happy', 'Happy'), s('big', 'Big', 20),
    s('lashes', 'Long Lashes'), s('wink', 'Wink'), s('starry', 'Starry', 20), s('sleepy', 'Sleepy'),
  ] },
  eyeColor: { label: 'Eye Color', icon: '💎', type: 'color', paired: true, options: [
    c('blue', '#4A90D9'), c('green', '#3BAA7A'), c('brown', '#7A4A2A'), c('purple', '#8E5BD9'), c('teal', '#1FA6A6'),
    c('pink', '#E0569B'), c('grey', '#8C97A8'), c('gold', '#D4A017', 'gold', 20),
  ] },
  brows: { label: 'Eyebrows', icon: '〰️', type: 'style', preview: 'face', options: [s('soft', 'Soft'), s('thick', 'Thick'), s('arched', 'Arched'), s('straight', 'Straight'), s('none', 'None')] },
  cheeks: { label: 'Cheeks', icon: '😊', type: 'style', preview: 'face', options: [s('blush', 'Blush'), s('rosy', 'Rosy'), s('freckles', 'Freckles'), s('hearts', 'Hearts', 15), s('stars', 'Stars', 15), s('none', 'None')] },
  mouth: { label: 'Lips', icon: '👄', type: 'style', preview: 'face', pair: 'lipColor', options: [s('smile', 'Smile'), s('grin', 'Big Grin'), s('cute', 'Open Smile'), s('cat', 'Kitty'), s('o', 'Ooh!'), s('tongue', 'Silly')] },
  lipColor: { label: 'Lipstick', icon: '💄', type: 'color', paired: true, options: [
    c('natural', '#D0587A'), c('pink', '#FF6FAE'), c('coral', '#FF7F50'), c('red', '#E8334F', 'red', 10), c('berry', '#A3245B', 'berry', 10), c('purple', '#9B59D0', 'purple', 10),
  ] },
  hairStyle: { label: 'Hair', icon: '💇‍♀️', type: 'style', preview: 'head', pair: 'hairColor', options: [
    s('long', 'Long'), s('curly', 'Curly'), s('pigtails', 'Pigtails'), s('bob', 'Bob'), s('bun', 'Space Buns', 30),
    s('mega-waves', 'Mega Waves', 50), s('ponytail', 'Ponytail'), s('braids', 'Braids', 30),
  ] },
  hairColor: { label: 'Hair Color', icon: '🌈', type: 'color', paired: true, options: [
    c('pink', '#F8B4D9'), c('lilac', '#CDB4F8'), c('mint', '#B4F0D6'), c('sky', '#B4D8F8'), c('lemon', '#FFF0A8'), c('peach', '#FFCBA8'),
    c('rainbow', 'rainbow', 'rainbow', 40), c('silver', '#E6E8F2', 'silver', 30), c('midnight', '#3B2C6B', 'midnight', 30),
    c('black', '#2B2230'), c('brown', '#6B4226'), c('blonde', '#F2D27A'), c('red', '#C8553D'),
  ] },
  top: { label: 'Top', icon: '👚', type: 'style', preview: 'body', pair: 'topColor', options: [
    s('shells', 'Shell Top'), s('tee', 'T-Shirt'), s('tank', 'Striped Tank'), s('hoodie', 'Hoodie', 30), s('sweater', 'Cozy Sweater', 30),
    s('star', 'Star Top', 20), s('bow', 'Bow Top', 20),
  ] },
  topColor: { label: 'Top Color', icon: '🎨', type: 'color', paired: true, options: CLOTH },
  tailStyle: { label: 'Tail', icon: '🧜‍♀️', type: 'style', preview: 'tail', pair: 'tailColor', options: [
    s('classic', 'Classic'), s('flowy', 'Flowy'), s('butterfly', 'Butterfly', 30), s('double-fins', 'Double Fins', 40),
  ] },
  tailColor: { label: 'Tail Color', icon: '🐚', type: 'color', paired: true, options: [
    c('seafoam', '#9EE6DC'), c('rose', '#F7B2C8'), c('lavender', '#C9B6F2'), c('sky', '#A8D4F5'),
    c('apricot', '#FFC9A3'), c('mint', '#B8F2C2'), c('rainbow', 'rainbow', 'rainbow', 50),
    c('gold', '#F2C94C', 'gold', 40), c('pearl', '#F4F0FA', 'pearl', 30),
  ] },
  // Tail bling (ids kept from the old "fin shoes" so saved looks still work).
  fins: { label: 'Tail Bling', icon: '🎀', type: 'style', preview: 'fins', options: [s('none', 'None'), s('fins-sneakers', 'Bow Band', 15), s('fins-sparkle', 'Sparkle Cuff', 20), s('fins-boots', 'Pearl Anklet', 20), s('fins-flower', 'Flower Band', 15)] },
  hat: { label: 'Hats', icon: '👒', type: 'style', preview: 'head', options: [
    s('none', 'None'), s('hat-beanie', 'Beanie', 15), s('hat-sun', 'Sun Hat', 15), s('hat-cap', 'Cap', 15), s('hat-bunny', 'Bunny Ears', 20),
    s('hat-cat', 'Kitty Ears', 20), s('hat-flowers', 'Flower Crown', 25), s('hat-party', 'Party Hat', 15), s('hat-witch', 'Witch Hat', 25),
  ] },
  glasses: { label: 'Glasses', icon: '🕶️', type: 'style', preview: 'face', options: [s('none', 'None'), s('glasses-round', 'Cool Shades', 15), s('glasses-heart', 'Heart Glasses', 15), s('glasses-star', 'Star Glasses', 15)] },
  necklace: { label: 'Necklace', icon: '📿', type: 'style', preview: 'neck', options: [s('none', 'None'), s('necklace-pearls', 'Pearls', 15), s('necklace-shell', 'Shell', 10), s('necklace-heart', 'Heart', 15)] },
  acc: { label: 'Hair Clips', icon: '👑', type: 'style', preview: 'head', options: [
    s('none', 'None'), s('starfish', 'Starfish'), s('flower', 'Flower'), s('bow', 'Bow'), s('crown', 'Crown', 30), s('pearl-tiara', 'Pearl Tiara', 40),
  ] },
  pet: { label: 'Pet', icon: '🐠', type: 'pet', options: [
    c('none', '', 'None'), c('fish', 'fish', 'Clownfish'), c('crab', 'crab', 'Crab', 20), c('turtle', 'turtle', 'Turtle', 20),
    c('puffer', 'puffer', 'Puffer Fish', 30), c('octopus', 'octopus', 'Octopus', 30), c('axolotl', 'axolotl', 'Axolotl', 30), c('dolphin', 'dolphin', 'Dolphin', 40),
  ] },
} satisfies Record<string, Category>;

export type CategoryId = keyof typeof CATEGORIES;
export const CATEGORY_IDS = Object.keys(CATEGORIES) as CategoryId[];
export type Look = Record<CategoryId, string>;

export const DEFAULT_LOOK: Look = Object.fromEntries(
  CATEGORY_IDS.map((k) => [k, CATEGORIES[k].options[0].id]),
) as Look;

/** Fill in any options added since this look was saved. */
export const completeLook = (look: Partial<Look> | undefined): Look => ({ ...DEFAULT_LOOK, ...(look ?? {}) });

export function findOption(cat: CategoryId, id: string): { option: Option; index: number } {
  const opts: Option[] = CATEGORIES[cat].options;
  const index = Math.max(0, opts.findIndex((o) => o.id === id));
  return { option: opts[index], index };
}

/** Key used in the child's "owned" list for a bought option. */
export const ownedKey = (cat: CategoryId, id: string) => `${cat}:${id}`;
