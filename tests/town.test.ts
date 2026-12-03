import { describe, it, expect } from 'vitest';
import * as T from '../src/lib/town';
import { CAFE } from '../src/content/places/cafe';
import { PLAYPLACE } from '../src/content/places/playplace';
import { DINER } from '../src/content/places/diner';

const R = CAFE.rules;
const station = (k: string) => R.stations.find((s) => s.kind === k)!;
const disp = (k: string) => R.dispensers.find((d) => d.spawns === k)!;
const newest = (s: T.SceneState) => s.items[s.items.length - 1];

describe('café', () => {
  it('cup in the coffee machine makes coffee', () => {
    let s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const cup = newest(s);
    const m = station('coffee');
    const r = T.dropItem(s, R, cup.id, { x: m.x + 10, y: m.y + 10 });
    expect(r.cook).toMatchObject({ itemId: cup.id, makes: 'coffee' });
    s = T.finishCook(r.state, cup.id, 'coffee');
    expect(s.items.find((i) => i.id === cup.id)?.kind).toBe('coffee');
  });

  it('only one thing in a machine at a time', () => {
    let s = T.spawn(T.spawn(T.initialScene(R), R, disp('cup').id), R, disp('cup').id);
    const [a, b] = s.items.filter((i) => i.kind === 'cup');
    const m = station('coffee');
    s = T.dropItem(s, R, a.id, { x: m.x + 5, y: m.y + 5 }).state;
    const r = T.dropItem(s, R, b.id, { x: m.x + 5, y: m.y + 5 });
    expect(r.cook).toBeUndefined();
  });

  it('pulling coffee out early stops the cooking', () => {
    let s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const cup = newest(s), m = station('coffee');
    s = T.dropItem(s, R, cup.id, { x: m.x + 5, y: m.y + 5 }).state;
    s = T.dropItem(s, R, cup.id, { x: 900, y: 750 }).state;
    expect(T.finishCook(s, cup.id, 'coffee').items.find((i) => i.id === cup.id)?.kind).toBe('cup');
  });

  it('milk on coffee makes a latte, and the milk goes back home', () => {
    let s: T.SceneState = { ...T.initialScene(R), items: [...T.initialScene(R).items, { id: 'c', kind: 'coffee', x: 700, y: 760 }] };
    const milk = s.items.find((i) => i.kind === 'milk')!;
    s = T.dropItem(s, R, milk.id, { x: 705, y: 755 }).state;
    expect(s.items.find((i) => i.id === 'c')?.kind).toBe('latte');
    expect(s.items.find((i) => i.id === milk.id)).toMatchObject({ x: milk.home!.x, y: milk.home!.y });
  });

  it('give food to the mermaid, tap to eat it', () => {
    let s = T.spawn(T.initialScene(R), R, disp('donut').id);
    const d = newest(s);
    s = T.dropItem(s, R, d.id, { x: s.mermaid.x, y: s.mermaid.y }).state;
    expect(s.mermaid.holding).toBe(d.id);
    const r = T.eatHeld(s, R);
    expect(r.ate).toBe(true);
    expect(r.state.items.find((i) => i.id === d.id)).toBeUndefined();
    expect(r.state.mermaid.holding).toBeUndefined();
  });

  it('drinking coffee leaves an empty cup in her hand', () => {
    let s: T.SceneState = { ...T.initialScene(R), items: [{ id: 'c', kind: 'coffee', x: 0, y: 0 }] };
    s = { ...s, mermaid: { ...s.mermaid, holding: 'c' } };
    s = T.eatHeld(s, R).state;
    expect(s.items[0].kind).toBe('cup');
    expect(s.mermaid.holding).toBe('c');
  });

  it('trash removes things but never the milk or sprinkles', () => {
    let s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const cup = newest(s), t = R.trash!;
    s = T.dropItem(s, R, cup.id, { x: t.x + 5, y: t.y + 5 }).state;
    expect(s.items.find((i) => i.id === cup.id)).toBeUndefined();
    const milk = s.items.find((i) => i.kind === 'milk')!;
    s = T.dropItem(s, R, milk.id, { x: t.x + 5, y: t.y + 5 }).state;
    expect(s.items.find((i) => i.id === milk.id)).toBeDefined();
  });

  it('dispensers stop at their limit', () => {
    let s = T.initialScene(R);
    for (let i = 0; i < 20; i++) s = T.spawn(s, R, disp('cup').id);
    expect(s.items.filter((i) => i.kind === 'cup').length).toBe(disp('cup').max ?? 6);
  });

  it('mermaid sits when dropped on a seat (diner booth)', () => {
    const D = DINER.rules;
    const seat = D.zones.find((z) => z.kind === 'seat')!;
    const r = T.dropMermaid(T.initialScene(D), D, { x: seat.x + 10, y: seat.y + 10 });
    expect(r.state.mermaid).toMatchObject({ ...seat.snap, zone: seat.id });
  });
});

describe('underwater: floating and sinking', () => {
  it('things let go in open water sink to the floor', () => {
    const s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const r = T.dropItem(s, R, newest(s).id, { x: 100, y: 600 });
    expect(r.state.items.find((i) => i.id === newest(s).id)).toMatchObject({ x: 100, y: 845 });
  });
  it('things let go above the counter land on the counter', () => {
    const s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const r = T.dropItem(s, R, newest(s).id, { x: 500, y: 250 });
    expect(r.state.items.find((i) => i.id === newest(s).id)?.y).toBe(520);
  });
  it('the mermaid floats back up if let go near the floor', () => {
    const r = T.dropMermaid(T.initialScene(R), R, { x: 900, y: 860 });
    expect(r.state.mermaid.y).toBe(R.swimMaxY);
  });
  it('she hovers above a chair, not on it', () => {
    const seat = DINER.rules.zones.find((z) => z.kind === 'seat')!;
    expect(seat.snap!.y).toBeLessThanOrEqual(DINER.rules.swimMaxY);
  });
});

describe('play place', () => {
  const P = PLAYPLACE.rules;
  it('slide takes her from the top to the bottom', () => {
    const slide = P.zones.find((z) => z.kind === 'slide')!;
    const r = T.dropMermaid(T.initialScene(P), P, { x: slide.x + 5, y: slide.y + 5 });
    expect(r.zone?.kind).toBe('slide');
    expect(r.state.mermaid).toMatchObject(slide.to!);
  });
  it('dropping her anywhere else just moves her', () => {
    const r = T.dropMermaid(T.initialScene(P), P, { x: 800, y: 150 });
    expect(r.state.mermaid).toMatchObject({ x: 800, y: 150, zone: undefined });
    const slide = P.zones.find((z) => z.kind === 'slide')!;
    expect(slide.path!.at(-1)).toEqual(slide.to);
  });
});

describe('saving rooms', () => {
  it('food left cooking is ready when the app is reopened', () => {
    let s = T.spawn(T.initialScene(R), R, disp('cup').id);
    const cup = newest(s), m = station('coffee');
    s = T.dropItem(s, R, cup.id, { x: m.x + 5, y: m.y + 5 }).state;
    expect(T.finishAll(s, R).items.find((i) => i.id === cup.id)?.kind).toBe('coffee');
  });
  it('nothing in machines: unchanged', () => {
    const s = T.initialScene(R);
    expect(T.finishAll(s, R)).toBe(s);
  });
});

describe('room layout changes', () => {
  it('the layout key changes when shelves or start positions move', () => {
    const k = T.layoutKey(R);
    expect(T.layoutKey(R)).toBe(k);
    const moved = { ...R, start: { ...R.start, items: R.start.items.map((i, n) => (n === 0 ? { ...i, y: i.y + 50 } : i)) } };
    expect(T.layoutKey(moved)).not.toBe(k);
  });
});
