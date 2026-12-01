import { describe, it, expect } from 'vitest';
import * as G from '../src/lib/game';
import * as T from '../src/lib/town';
import { DINER } from '../src/content/places/diner';
import { nextOrder, isRightOrder, orderWords } from '../src/lib/orders';
import { cookbook } from '../src/lib/cookbook';
import { hasArt } from '../src/town/items';
import { migrate } from '../src/lib/migrate';
import { ORDER_REWARD } from '../src/content/economy';

const orders = DINER.orders!;

describe('order tickets', () => {
  it('never the same ticket twice in a row', () => {
    let prev: string | undefined;
    for (let i = 0; i < 50; i++) { const o = nextOrder(orders, prev); expect(o.kind).not.toBe(prev); prev = o.kind; }
  });
  it('every order can really be made in the diner and has a picture', () => {
    const makeable = new Set(cookbook(DINER).map((r) => r.out.kind));
    for (const o of orders) {
      expect(hasArt(o.kind), o.kind).toBe(true);
      expect(o.kind in DINER.rules.eat, `${o.kind} edible`).toBe(true);
      expect(makeable.has(o.kind) || DINER.rules.recipes.some((r) => r.makes === o.kind), o.kind).toBe(true);
    }
  });
  it('right and wrong', () => {
    expect(isRightOrder(orders[0], orders[0].kind)).toBe(true);
    expect(isRightOrder(orders[0], 'toast')).toBe(orders[0].kind === 'toast');
    expect(orderWords({ kind: 'x', text: 'Pancakes with syrup, please!' })).toBe('pancakes with syrup');
    expect(orderWords({ kind: 'x', text: 'A fried egg, please!' })).toBe('fried egg');
  });
  it('serving food tells which kind was served', () => {
    let s = T.spawnKind(T.initialScene(DINER.rules), DINER.rules, 'tomato', { x: 900, y: 790 });
    const it = s.items.at(-1)!, c = DINER.rules.customers![0];
    expect(T.dropItem(s, DINER.rules, it.id, { x: c.x + 40, y: c.y + 100 }).servedKind).toBe('tomato');
  });
  it('pays 1 shell per right order, up to 5 a day; later orders still count', () => {
    let s = G.freshState('2026-12-01');
    for (let i = 0; i < 7; i++) s = G.orderDone(s).state;
    expect(s.shells).toBe(ORDER_REWARD.maxPerDay * ORDER_REWARD.shells);
    expect(s.ordersToday).toBe(7);
    s = G.dailyReset(s, '2026-12-02');
    expect(s).toMatchObject({ ordersToday: 0, orderShellsToday: 0, shells: 5 });
  });
  it('save upgrade v6 → v7', () => {
    const v6 = { ...G.freshState() } as Record<string, unknown>;
    delete v6.ordersToday; delete v6.orderShellsToday;
    expect(migrate(v6, 6)).toMatchObject({ ordersToday: 0, orderShellsToday: 0, schemaVersion: 7 });
  });
});
