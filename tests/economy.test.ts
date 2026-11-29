import { describe, it, expect } from 'vitest';
import * as G from '../src/lib/game';
import { RESCUE_COSTS } from '../src/content/economy';

const withPending = (ids: string[]) => {
  let s = G.freshState('2026-11-29');
  for (const id of ids) s = G.markDone(s, id);
  return s;
};

describe('chores and approvals', () => {
  it('tapping a chore makes it wait for a grown-up, with no reward yet', () => {
    const s = withPending(['c0']);
    expect(s.status.c0).toBe('pending');
    expect(s.shells).toBe(0);
  });

  it('approving pays 10 shells and 1 sparkle, once', () => {
    let s = withPending(['c0']);
    s = G.approve(s, 'c0').state;
    s = G.approve(s, 'c0').state; // second approve does nothing
    expect(s).toMatchObject({ shells: 10, sparkle: 1 });
    expect(s.status.c0).toBe('done');
  });

  it('cannot approve a chore that was not tapped', () => {
    const s = G.approve(G.freshState(), 'c0').state;
    expect(s.shells).toBe(0);
  });

  it('"Not yet" returns the chore to undone with no penalty', () => {
    let s = { ...withPending(['c0', 'c1']), shells: 30 };
    s = G.reject(s, 'c1');
    expect(s.status.c1).toBeUndefined();
    expect(s.shells).toBe(30);
  });

  it('approve all pays every pending chore and reports a level-up', () => {
    const ids = ['c0', 'c1', 'c2', 'c3', 'c4'];
    const r = G.approveAll(withPending(ids));
    expect(r.state.shells).toBe(50);
    expect(r.state.sparkle).toBe(5);
    expect(r.newTier).toBe('Shimmer');
  });

  it('bedtime done → asleep', () => {
    let s = G.freshState();
    for (const c of G.choresFor(s, 'bed')) s = G.approve(G.markDone(s, c.id), c.id).state;
    expect(G.isAsleep(s)).toBe(true);
  });
});

describe('daily reset', () => {
  it('a new day clears chore status but keeps everything earned', () => {
    let s = G.approve(withPending(['c0']), 'c0').state;
    s = { ...s, owned: ['hairStyle:bun'], rescued: ['f0'] };
    const next = G.dailyReset(s, '2026-11-30');
    expect(next.status).toEqual({});
    expect(next).toMatchObject({ shells: 10, sparkle: 1, owned: ['hairStyle:bun'], rescued: ['f0'], day: '2026-11-30' });
  });

  it('same day does nothing', () => {
    const s = withPending(['c0']);
    expect(G.dailyReset(s, '2026-11-29')).toBe(s);
  });

  it('todayKey uses the local calendar date', () => {
    expect(G.todayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('sparkle tiers', () => {
  it.each([[0, 'Pastel'], [4, 'Pastel'], [5, 'Shimmer'], [15, 'Glitter'], [30, 'Super Glitter'], [99, 'Super Glitter']])(
    '%i sparkle → %s', (sp, name) => expect(G.tierProgress(sp).name).toBe(name),
  );
  it('meter shows how much is left to the next level', () => {
    expect(G.tierProgress(7)).toMatchObject({ next: { name: 'Glitter', needed: 8 }, percent: 20 });
    expect(G.tierProgress(30).next).toBeNull();
  });
});

describe('dress up shop', () => {
  it('free options are worn without spending', () => {
    const r = G.pickOption(G.freshState(), 'hairStyle', 'curly');
    expect(r.kind).toBe('wear');
    expect(r.state.look.hairStyle).toBe('curly');
  });
  it('locked option: too few shells says how many are missing', () => {
    const r = G.pickOption({ ...G.freshState(), shells: 12 }, 'hairStyle', 'bun');
    expect(r).toMatchObject({ kind: 'tooPoor', missing: 18 });
  });
  it('buying spends shells once; wearing again later is free', () => {
    let s = { ...G.freshState(), shells: 35 };
    s = G.pickOption(s, 'hairStyle', 'bun').state;
    expect(s.shells).toBe(5);
    s = G.pickOption(s, 'hairStyle', 'long').state;
    s = G.pickOption(s, 'hairStyle', 'bun').state;
    expect(s.shells).toBe(5);
    expect(s.look.hairStyle).toBe('bun');
  });
});

describe('rescue', () => {
  it('needs enough sparkle and never spends it', () => {
    const s = { ...G.freshState(), sparkle: RESCUE_COSTS[0] };
    expect(G.popBubble(s, 'f1')).toMatchObject({ ok: false, missing: RESCUE_COSTS[1] - RESCUE_COSTS[0] });
    const r = G.popBubble(s, 'f0');
    expect(r.ok && r.state.rescued).toEqual(['f0']);
    expect(r.ok && r.state.sparkle).toBe(RESCUE_COSTS[0]);
  });
});

describe('grown-up chore editing', () => {
  it('adds a chore with defaults and deletes it with its status', () => {
    let s = G.addChore(G.freshState(), { routine: 'after', icon: '', plainName: ' Feed the fish ', funName: '' });
    const c = s.chores.at(-1)!;
    expect(c).toMatchObject({ icon: '⭐', plainName: 'Feed the fish', funName: 'Feed the fish', routine: 'after' });
    s = G.deleteChore(G.markDone(s, c.id), c.id);
    expect(s.chores.find((x) => x.id === c.id)).toBeUndefined();
    expect(s.status[c.id]).toBeUndefined();
  });
  it('ignores a chore with no name', () => {
    const s = G.freshState();
    expect(G.addChore(s, { routine: 'bed', icon: '', plainName: '  ', funName: '' })).toBe(s);
  });
});
