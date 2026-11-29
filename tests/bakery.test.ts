import { describe, it, expect } from 'vitest';
import * as T from '../src/lib/town';
import { CAFE } from '../src/content/places/cafe';
import { BOUTIQUE } from '../src/content/places/boutique';
import { SALON } from '../src/content/places/salon';

const R = CAFE.rules;
const find = (s: T.SceneState, k: string) => s.items.find((i) => i.kind === k)!;
const spawnK = (s: T.SceneState, k: string) => { s = T.spawn(s, R, R.dispensers.find((d) => d.spawns === k)!.id); return { s, it: s.items[s.items.length - 1] }; };
/** Put each ingredient into the bowl (fruit/eggs are spawned; pantry things are tools). */
function fill(s: T.SceneState, bowlId: string, ings: string[]) {
  for (const k of ings) {
    const bowl = s.items.find((i) => i.id === bowlId)!;
    let id: string;
    const tool = s.items.find((i) => i.kind === k && i.tool);
    if (tool) id = tool.id; else { const r = spawnK(s, k); s = r.s; id = r.it.id; }
    s = T.dropItem(s, R, id, { x: bowl.x + 10, y: bowl.y }).state;
  }
  return s;
}
const oven = R.stations.find((x) => x.kind === 'oven')!;
function bake(s: T.SceneState, id: string) {
  const r = T.dropItem(s, R, id, { x: oven.x + 30, y: oven.y + 30 });
  expect(r.cook).toBeDefined();
  return T.finishCook(r.state, id, r.cook!.makes).items.find((i) => i.id === id)!.kind;
}

describe('mixing bowl', () => {
  it('ingredients go into the bowl; pantry things go back on the shelf', () => {
    let s = T.initialScene(R);
    const bowl = find(s, 'bowl');
    s = fill(s, bowl.id, ['milk', 'butter', 'flour']);
    expect(s.items.find((i) => i.id === bowl.id)?.contents).toEqual(['milk', 'butter', 'flour']);
    const milk = find(s, 'milk');
    expect(milk).toMatchObject(milk.home!);
  });

  it("Nate's example: milk + butter + flour, into the oven → a cake (no stirring needed)", () => {
    let s = T.initialScene(R);
    const bowl = find(s, 'bowl');
    s = fill(s, bowl.id, ['milk', 'butter', 'flour']);
    expect(bake(s, bowl.id)).toBe('cake');
  });

  it.each([
    [['flour', 'egg', 'milk', 'chocolate'], 'batter-choc', 'cake-choc'],
    [['flour', 'egg', 'milk', 'strawberry'], 'batter-straw', 'cake-straw'],
    [['flour', 'butter', 'sugar'], 'dough-cookie', 'cookies'],
    [['flour', 'butter', 'sugar', 'chocolate'], 'dough-choc', 'cookies-choc'],
    [['flour', 'egg', 'blueberry'], 'batter-muffin', 'muffins'],
    [['flour', 'egg', 'sugar'], 'batter', 'cupcake'],
    [['banana', 'sprinkles'], 'batter-mystery', 'muffin-surprise'],
  ])('%j → stir → %s → bake → %s', (ings, batter, baked) => {
    let s = T.initialScene(R);
    const bowl = find(s, 'bowl');
    s = fill(s, bowl.id, ings);
    const r = T.stir(s, R, bowl.id);
    expect(r.state.items.find((i) => i.id === bowl.id)?.kind).toBe(batter);
    expect(r.say).toBeTruthy();
    expect(bake(r.state, bowl.id)).toBe(baked);
  });

  it('stirring an empty bowl does nothing', () => {
    const s = T.initialScene(R);
    expect(T.stir(s, R, find(s, 'bowl').id).state).toBe(s);
  });
});

describe('smoothie maker', () => {
  const bl = R.stations.find((x) => x.multi)!;
  it('fruit goes in, tap it, a smoothie comes out with those fruits (for its colour)', () => {
    let s = T.initialScene(R);
    for (const f of ['strawberry', 'banana']) {
      const r = spawnK(s, f); s = r.s;
      s = T.dropItem(s, R, r.it.id, { x: bl.x + 20, y: bl.y + 40 }).state;
    }
    expect(s.pots?.[bl.id]).toEqual(['strawberry', 'banana']);
    const r = T.blend(s, R, bl.id);
    const sm = r.state.items.find((i) => i.id === r.made)!;
    expect(sm).toMatchObject({ kind: 'smoothie', contents: ['strawberry', 'banana'] });
    expect(r.state.pots?.[bl.id]).toEqual([]);
  });
  it('holds at most 4 things', () => {
    let s = T.initialScene(R);
    for (let i = 0; i < 6; i++) { const r = spawnK(s, 'orange'); s = r.s; s = T.dropItem(s, R, r.it.id, { x: bl.x + 20, y: bl.y + 40 }).state; }
    expect(s.pots?.[bl.id]?.length).toBe(4);
  });
  it('empty blender: tapping does nothing', () => expect(T.blend(T.initialScene(R), R, bl.id).made).toBeUndefined());
});

describe('mermaid friends', () => {
  it('drop food on Pearl and she eats it', () => {
    let s = T.initialScene(R);
    const r0 = spawnK(s, 'strawberry'); s = r0.s;
    const pearl = R.customers![0];
    const r = T.dropItem(s, R, r0.it.id, { x: pearl.x + 40, y: pearl.y + 100 });
    expect(r.served).toBe('pearl');
    expect(r.state.items.find((i) => i.id === r0.it.id)).toBeUndefined();
  });
});

describe('boutique and brush', () => {
  const B = BOUTIQUE.rules;
  it('drop shoes on her: she wears them, the shoes go back on the shelf', () => {
    const s = T.initialScene(B);
    const shoes = s.items.find((i) => i.kind === 'fins-sparkle')!;
    const r = T.dropItem(s, B, shoes.id, { x: s.mermaid.x, y: s.mermaid.y + 80 });
    expect(r.wear).toEqual({ slot: 'fins', kind: 'fins-sparkle' });
    expect(r.state.items.find((i) => i.id === shoes.id)).toMatchObject(shoes.home!);
  });
  it('the salon brush is a free effect that changes nothing', () => {
    const fx = SALON.rules.onMermaid!.brush;
    expect(fx.set ?? fx.toggle ?? fx.cycle).toBeUndefined();
    expect(fx.say).toMatch(/shiny/);
  });
});
