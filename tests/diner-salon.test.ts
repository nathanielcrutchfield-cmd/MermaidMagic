import { describe, it, expect } from 'vitest';
import * as T from '../src/lib/town';
import * as G from '../src/lib/game';
import { DINER } from '../src/content/places/diner';
import { SALON } from '../src/content/places/salon';
import { applyEffect, changes, keepLook, tryOnCost } from '../src/lib/salon';
import { DEFAULT_LOOK } from '../src/content/cosmetics';

const cook = (rules: T.PlaceRules, disp: string, station: string) => {
  const d = rules.dispensers.find((x) => x.spawns === disp);
  let s = d ? T.spawn(T.initialScene(rules), rules, d.id) : T.spawnKind(T.initialScene(rules), rules, disp, { x: 920, y: 800 });
  const it = s.items[s.items.length - 1];
  const st = rules.stations.find((x) => x.kind === station)!;
  const r = T.dropItem(s, rules, it.id, { x: st.x + 20, y: st.y + 20 });
  expect(r.cook).toBeDefined();
  s = T.finishCook(r.state, it.id, r.cook!.makes);
  return { s, id: it.id, kind: s.items.find((i) => i.id === it.id)!.kind };
};

describe('diner', () => {
  const R = DINER.rules;
  it('egg in the pan → fried egg; bread in toaster → toast; batter on griddle → pancakes; glass in juicer → juice', () => {
    expect(cook(R, 'egg', 'stove').kind).toBe('egg-fried');
    expect(cook(R, 'bread', 'toaster').kind).toBe('toast');
    expect(cook(R, 'pancake-batter', 'griddle').kind).toBe('pancakes');
    expect(cook(R, 'glass', 'juicer').kind).toBe('juice');
  });
  it('syrup and butter dress up pancakes, then they can be eaten', () => {
    let { s, id } = cook(R, 'pancake-batter', 'griddle');
    s = T.dropItem(s, R, id, { x: 1000, y: 700 }).state;
    const at = s.items.find((i) => i.id === id)!;
    const butter = s.items.find((i) => i.kind === 'butter')!;
    s = T.dropItem(s, R, butter.id, { x: at.x, y: at.y }).state;
    const syrup = s.items.find((i) => i.kind === 'syrup')!;
    s = T.dropItem(s, R, syrup.id, { x: at.x, y: at.y }).state;
    expect(s.items.find((i) => i.id === id)?.kind).toBe('pancakes-syrup');
    s = T.dropItem(s, R, id, { x: s.mermaid.x, y: s.mermaid.y }).state;
    expect(T.eatHeld(s, R).state.items.find((i) => i.id === id)).toBeUndefined();
  });
  it('juice leaves an empty glass', () => {
    let { s, id } = cook(R, 'glass', 'juicer');
    s = T.dropItem(s, R, id, { x: s.mermaid.x, y: s.mermaid.y }).state;
    expect(T.eatHeld(s, R).state.items.find((i) => i.id === id)?.kind).toBe('glass');
  });
});

describe('salon', () => {
  const R = SALON.rules;
  const tool = (s: T.SceneState, k: string) => s.items.find((i) => i.kind === k)!;
  it('dropping a dye bottle on her gives an effect and the bottle goes back to the shelf', () => {
    const s = T.initialScene(R);
    const dye = tool(s, 'dye-mint');
    const r = T.dropItem(s, R, dye.id, { x: s.mermaid.x, y: s.mermaid.y });
    expect(r.effect).toEqual({ set: { cat: 'hairColor', id: 'mint' }, say: expect.any(String) });
    expect(tool(r.state, 'dye-mint')).toMatchObject({ x: dye.x, y: dye.y });
    expect(r.state.mermaid.holding).toBeUndefined();
  });
  it('scissors cycle the hairstyle; accessories toggle on and off', () => {
    let look = applyEffect(DEFAULT_LOOK, R.onMermaid!.scissors);
    expect(look.hairStyle).toBe('curly');
    look = applyEffect(look, R.onMermaid!.comb);
    expect(look.hairStyle).toBe('long');
    look = applyEffect(look, R.onMermaid!['acc-bow']);
    expect(look.acc).toBe('bow');
    expect(applyEffect(look, R.onMermaid!['acc-bow']).acc).toBe('none');
  });
  it('Keep It wears free things and buys what she can afford', () => {
    const s = { ...G.freshState(), shells: 35 };
    const preview = { ...s.look, hairColor: 'mint', acc: 'crown' }; // mint free, crown 30
    expect(tryOnCost(s, preview)).toBe(30);
    const r = keepLook(s, preview);
    expect(r.state.look).toMatchObject({ hairColor: 'mint', acc: 'crown' });
    expect(r.state.shells).toBe(5);
    expect(r.tooPricey).toEqual([]);
  });
  it('Keep It skips what costs too much, and says how many shells are missing', () => {
    const s = { ...G.freshState(), shells: 10 };
    const r = keepLook(s, { ...s.look, hairColor: 'rainbow', acc: 'bow' });
    expect(r.state.look).toMatchObject({ hairColor: 'pink', acc: 'bow' });
    expect(r.tooPricey).toEqual([{ cat: 'hairColor', missing: 30 }]);
    expect(r.state.shells).toBe(10);
  });
  it('no changes, nothing to keep', () => expect(changes(DEFAULT_LOOK, DEFAULT_LOOK)).toEqual([]));
});
