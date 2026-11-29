import { describe, it, expect } from 'vitest';
import * as T from '../src/lib/town';
import { PLACES } from '../src/content/places';
import { DINER } from '../src/content/places/diner';
import { CAFE } from '../src/content/places/cafe';
import { hasArt, ITEM_NAMES } from '../src/town/items';

const R = DINER.rules;
const plateOf = (s: T.SceneState) => s.items.find((i) => i.kind === 'plate')!;
function build(ings: string[]) {
  let s = T.initialScene(R);
  for (const k of ings) {
    const p = plateOf(s);
    const tool = s.items.find((i) => i.kind === k && i.tool);
    let id: string;
    if (tool) id = tool.id; else { s = T.spawnKind(s, R, k, { x: 900, y: 790 }); id = s.items[s.items.length - 1].id; }
    s = T.dropItem(s, R, id, { x: p.x + 10, y: p.y }).state;
  }
  const p = plateOf(s);
  expect(p.contents?.length).toBe(ings.length);
  return T.stir(s, R, p.id);
}

describe('diner fridge and plates', () => {
  it('fridge items appear in front of the fridge, up to a limit', () => {
    let s = T.initialScene(R);
    for (let i = 0; i < 9; i++) s = T.spawnKind(s, R, 'cheese', { x: 922, y: 800 });
    expect(s.items.filter((i) => i.kind === 'cheese').length).toBe(6);
  });
  it.each([
    [['bread', 'ham', 'cheese'], 'sandwich-ham'],
    [['bread', 'cheese'], 'sandwich-cheese'],
    [['toast', 'cheese'], 'sandwich-cheese'],
    [['bread', 'lettuce', 'tomato'], 'sandwich-veggie'],
    [['lettuce', 'tomato'], 'salad'],
    [['tomato', 'ham'], 'snack-plate'],
  ])('%j on a plate → %s', (ings, made) => {
    const r = build(ings);
    expect(plateOf({ ...r.state, items: r.state.items }) ?? r.state.items.find((i) => i.kind === made)).toBeDefined();
    expect(r.state.items.some((i) => i.kind === made)).toBe(true);
  });
  it('cheese sandwich on the griddle → grilled cheese; eating it leaves an empty plate', () => {
    let { state: s } = build(['bread', 'cheese']);
    const sw = s.items.find((i) => i.kind === 'sandwich-cheese')!;
    const g = R.stations.find((x) => x.kind === 'griddle')!;
    const r = T.dropItem(s, R, sw.id, { x: g.x + 20, y: g.y + 20 });
    expect(r.cook?.makes).toBe('grilled-cheese');
    s = T.finishCook(r.state, sw.id, 'grilled-cheese');
    s = T.dropItem(s, R, sw.id, { x: 1000, y: 700 }).state;
    const eaten = T.eatItem(s, R, sw.id);
    expect(eaten.ate).toBe(true);
    expect(eaten.state.items.find((i) => i.id === sw.id)?.kind).toBe('plate');
  });
  it('milk on a glass → a glass of milk', () => {
    let s = T.spawn(T.initialScene(R), R, R.dispensers.find((d) => d.spawns === 'glass')!.id);
    const glass = s.items[s.items.length - 1];
    s = T.dropItem(s, R, glass.id, { x: 1000, y: 700 }).state;
    s = T.spawnKind(s, R, 'milk', { x: 900, y: 790 });
    const milk = s.items[s.items.length - 1];
    const at = s.items.find((i) => i.id === glass.id)!;
    s = T.dropItem(s, R, milk.id, { x: at.x, y: at.y }).state;
    expect(s.items.find((i) => i.id === glass.id)?.kind).toBe('milk-glass');
  });
});

describe('tap to eat', () => {
  it('food can be eaten where it is; things still cooking cannot', () => {
    let s = T.spawn(T.initialScene(CAFE.rules), CAFE.rules, CAFE.rules.dispensers.find((d) => d.spawns === 'donut')!.id);
    const d = s.items[s.items.length - 1];
    expect(T.eatItem(s, CAFE.rules, d.id).ate).toBe(true);
    s = { ...s, items: s.items.map((i) => (i.id === d.id ? { ...i, station: 'oven' } : i)) };
    expect(T.eatItem(s, CAFE.rules, d.id).ate).toBe(false);
  });
  it('raw things that are not food are not eaten', () => {
    const s = T.initialScene(CAFE.rules);
    expect(T.eatItem(s, CAFE.rules, s.items.find((i) => i.kind === 'flour')!.id).ate).toBe(false);
  });
});

describe('every item has a drawing and a name', () => {
  it('all kinds used in every place', () => {
    const kinds = new Set<string>();
    for (const p of Object.values(PLACES)) {
      const r = p.rules;
      r.start.items.forEach((i) => kinds.add(i.kind));
      r.dispensers.forEach((d) => kinds.add(d.spawns));
      r.recipes.forEach((x) => { kinds.add(x.makes); kinds.add(x.drop); if (x.target) kinds.add(x.target); });
      (r.mixes ?? []).forEach((m) => { kinds.add(m.makes); m.needs.forEach((n) => kinds.add(n)); });
      if (r.mixFallback) kinds.add(r.mixFallback.makes);
      Object.entries(r.eat).forEach(([k, v]) => { kinds.add(k); if (v) kinds.add(v); });
      (p.cabinets ?? []).forEach((c) => c.shelves.flat().forEach((i) => kinds.add(i.kind)));
      r.stations.forEach((st) => st.multi && kinds.add(st.multi.makes));
    }
    const missing = [...kinds].filter((k) => !hasArt(k) || !ITEM_NAMES[k]);
    expect(missing).toEqual([]);
  });
});
