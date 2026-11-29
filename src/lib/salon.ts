// Salon try-ons: change a preview look, then keep what she owns (or can buy).
import { CATEGORIES, findOption, type CategoryId, type Look } from '../content/cosmetics';
import type { MermaidEffect } from './town';
import { pickOption, type GameState } from './game';

export function applyEffect(look: Look, fx: MermaidEffect): Look {
  if (fx.set) return { ...look, [fx.set.cat]: fx.set.id };
  if (fx.toggle) {
    const cat = fx.toggle.cat as CategoryId;
    return { ...look, [cat]: look[cat] === fx.toggle.id ? CATEGORIES[cat].options[0].id : fx.toggle.id };
  }
  if (fx.cycle) {
    const cat = fx.cycle.cat as CategoryId;
    const opts = CATEGORIES[cat].options;
    const i = findOption(cat, look[cat]).index;
    return { ...look, [cat]: opts[(i + fx.cycle.dir + opts.length) % opts.length].id };
  }
  return look;
}

/** Categories where the try-on differs from her real look. */
export const changes = (real: Look, preview: Look) => (Object.keys(preview) as CategoryId[]).filter((k) => preview[k] !== real[k]);

/** Shell cost of the try-on look (only things she doesn't own yet). */
export function tryOnCost(s: GameState, preview: Look): number {
  return changes(s.look, preview).reduce((sum, cat) => {
    const { option } = findOption(cat, preview[cat]);
    return sum + (pickOption(s, cat, option.id).kind === 'wear' ? 0 : option.cost ?? 0);
  }, 0);
}

/** "Keep it": wear everything she owns or can afford; report what was too expensive. */
export function keepLook(s: GameState, preview: Look): { state: GameState; kept: CategoryId[]; tooPricey: { cat: CategoryId; missing: number }[] } {
  let state = s;
  const kept: CategoryId[] = [], tooPricey: { cat: CategoryId; missing: number }[] = [];
  for (const cat of changes(s.look, preview)) {
    const r = pickOption(state, cat, preview[cat]);
    if (r.kind === 'tooPoor') tooPricey.push({ cat, missing: r.missing });
    else { state = r.state; kept.push(cat); }
  }
  return { state, kept, tooPricey };
}
