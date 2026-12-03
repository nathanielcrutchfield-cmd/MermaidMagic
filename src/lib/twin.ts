// The evil twin is never saved: it is worked out from the child's mermaid.
import { CATEGORIES, findOption, type Look } from '../content/cosmetics';

export function hexToHsl(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let H = 0, S = 0;
  const L = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    S = L > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    H = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  }
  return [H, S, L];
}

/** Opposite side of the colour wheel, and dark. */
export function opposite(color: string): string {
  if (color === 'rainbow') return '#2A1B3D';
  const [h, s, l] = hexToHsl(color);
  const hue = Math.round((h + 180) % 360);
  const sat = Math.round(Math.min(1, s * 0.6 + 0.35) * 100);
  const lig = Math.round(Math.max(0.16, Math.min(0.32, 1 - l)) * 100);
  return `hsl(${hue},${sat}%,${lig}%)`;
}

/** Marina → Aniram */
export function twinName(name: string): string {
  const r = name.trim().split('').reverse().join('').toLowerCase();
  return r ? r[0].toUpperCase() + r.slice(1) : 'Shadow';
}

/** The twin's name: the one the child picked, or her mermaid name backwards. */
export const twinNameOf = (s: { mermaidName: string; twinNameCustom?: string }) => s.twinNameCustom?.trim() || twinName(s.mermaidName);

/** Index of the option at the other end of the list. */
export function flipIndex(len: number, i: number) {
  return len - 1 - i;
}

/** Colours and style indexes the drawing needs, for the mermaid or her twin. */
export type Resolved = {
  skin: string; hair: string; tail: string; eye: string; lip: string; topColor: string;
  hairStyle: number; tailStyle: number; eyes: number; acc: number; pet: string;
  size: string; brows: string; cheeks: string; mouth: string; top: string;
  hat?: string; glasses?: string; necklace?: string; fins?: string;
  /** The twin wears her dark crown unless the child picked hair clips for her. */
  twinCrown: boolean;
  /** The twin's sneaky half-closed eyes, unless the child picked eyes for her. */
  twinEyes: boolean;
};

const wornOrNone = (v: string) => (v === 'none' ? undefined : v);

/**
 * What to draw. For the twin, every part is the automatic opposite of the child's mermaid,
 * except parts the child chose for her in Dress Up (twinPicks), which are used as picked.
 */
export function resolveLook(look: Look, twin = false, twinPicks: Partial<Look> = {}): Resolved {
  const picked = (k: keyof Look) => twin && twinPicks[k] !== undefined;
  const src = (k: keyof Look) => (picked(k) ? (twinPicks[k] as string) : look[k]);
  const val = (k: keyof Look) => findOption(k, src(k)).option.value;
  const idx = (k: keyof Look) => findOption(k, src(k)).index;
  const len = (k: keyof Look) => CATEGORIES[k].options.length;
  const flip = (k: keyof Look) => (twin && !picked(k) ? flipIndex(len(k), idx(k)) : idx(k));
  const col = (k: keyof Look) => (twin && !picked(k) ? opposite(val(k)) : val(k));
  const auto = (k: keyof Look) => twin && !picked(k);
  const topIdx = flip('top');
  return {
    skin: val('skin'), // twins share skin and size unless picked
    size: val('size'),
    hair: col('hairColor'),
    tail: col('tailColor'),
    eye: col('eyeColor'),
    topColor: col('topColor'),
    lip: auto('lipColor') ? '#5a2a4a' : val('lipColor'),
    hairStyle: flip('hairStyle'),
    tailStyle: flip('tailStyle'),
    eyes: idx('eyes'),
    acc: idx('acc'),
    brows: auto('brows') ? 'angry' : val('brows'),
    cheeks: auto('cheeks') ? 'none' : val('cheeks'),
    mouth: auto('mouth') ? 'smirk' : val('mouth'),
    top: CATEGORIES.top.options[topIdx].value,
    pet: twin && !picked('pet') ? (idx('pet') > 0 ? 'shark' : '') : val('pet'),
    hat: auto('hat') ? undefined : wornOrNone(val('hat')),
    glasses: auto('glasses') ? undefined : wornOrNone(val('glasses')),
    necklace: auto('necklace') ? undefined : wornOrNone(val('necklace')),
    fins: auto('fins') ? undefined : wornOrNone(val('fins')),
    twinCrown: twin && !picked('acc'),
    twinEyes: twin && !picked('eyes'),
  };
}
