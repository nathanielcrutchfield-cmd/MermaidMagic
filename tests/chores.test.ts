import { describe, it, expect } from 'vitest';
import * as G from '../src/lib/game';
import { daysLabel, newChore, CHORE_IDEAS } from '../src/content/chores';
import { migrate } from '../src/lib/migrate';
import { checkPin, hashPin, newSalt } from '../src/lib/pin';

const SUNDAY = '2026-11-29', MONDAY = '2026-11-30';

describe('custom chores', () => {
  it('a chore only shows on its days', () => {
    let s = G.freshState(MONDAY);
    s = G.addChore(s, { plainName: 'Soccer bag', routine: 'after', days: [1, 3] });
    const c = s.chores.at(-1)!;
    expect(G.choresToday(s, 'after').some((x) => x.id === c.id)).toBe(true);
    expect(G.choresToday({ ...s, day: SUNDAY }, 'after').some((x) => x.id === c.id)).toBe(false);
  });
  it('paused chores are hidden from the child but kept', () => {
    let s = G.freshState(MONDAY);
    s = G.updateChore(s, 'c0', { paused: true });
    expect(G.choresToday(s).some((c) => c.id === 'c0')).toBe(false);
    expect(s.chores.some((c) => c.id === 'c0')).toBe(true);
  });
  it('approving pays that chore\'s own reward', () => {
    let s = G.updateChore(G.freshState(MONDAY), 'c0', { shells: 25, sparkle: 2 });
    s = G.approve(G.markDone(s, 'c0'), 'c0').state;
    expect(s).toMatchObject({ shells: 25, sparkle: 2 });
  });
  it('trusted chores count as soon as they are tapped', () => {
    let s = G.updateChore(G.freshState(MONDAY), 'c1', { needsApproval: false });
    s = G.markDone(s, 'c1');
    expect(s.status.c1).toBe('done');
    expect(s.shells).toBe(10);
  });
  it('editing keeps the id and ignores a blank name', () => {
    const s = G.freshState(MONDAY);
    expect(G.updateChore(s, 'c0', { plainName: '  ' })).toBe(s);
    const e = G.updateChore(s, 'c0', { plainName: 'Make bed nicely', icon: '🧸', routine: 'anytime' });
    expect(e.chores.find((c) => c.id === 'c0')).toMatchObject({ plainName: 'Make bed nicely', icon: '🧸', routine: 'anytime' });
  });
  it('move up and down within a list', () => {
    const s = G.freshState(MONDAY);
    const m = G.moveChore(s, 'c1', -1);
    expect(G.choresFor(m, 'morning').map((c) => c.id).slice(0, 2)).toEqual(['c1', 'c0']);
    expect(G.moveChore(m, 'c1', -1)).toBe(m);
  });
  it('bedtime only counts today\'s bedtime chores', () => {
    let s = G.freshState(MONDAY);
    s = G.addChore(s, { plainName: 'Weekend bath', routine: 'bed', days: [0, 6] });
    for (const c of G.choresToday(s, 'bed')) s = G.approve(G.markDone(s, c.id), c.id).state;
    expect(G.isAsleep(s)).toBe(true);
  });
  it('day labels', () => {
    expect(daysLabel([0, 1, 2, 3, 4, 5, 6])).toBe('Every day');
    expect(daysLabel([1, 2, 3, 4, 5])).toBe('Weekdays');
    expect(daysLabel([3, 1])).toBe('Mon, Wed');
  });
  it('ideas library has 30+ chores with names', () => {
    expect(CHORE_IDEAS.length).toBeGreaterThanOrEqual(30);
    expect(CHORE_IDEAS.every((i) => i.plainName && i.icon)).toBe(true);
  });
  it('save upgrade v4 → v5 gives old chores every day, 10 shells, needs approval', () => {
    const v4 = { ...G.freshState(MONDAY), chores: [{ id: 'c0', icon: '🛏️', funName: 'Fluff', plainName: 'Make bed', routine: 'morning' }] } as unknown as Record<string, unknown>;
    expect(migrate(v4, 4).chores[0]).toEqual(newChore('c0', { icon: '🛏️', funName: 'Fluff', plainName: 'Make bed', routine: 'morning' }));
    expect(migrate(v4, 4).chores[0]).toMatchObject({ days: [0, 1, 2, 3, 4, 5, 6], shells: 10, needsApproval: true, paused: false });
  });
});

describe('grown-up PIN', () => {
  it('is stored as a salted hash and checks correctly', async () => {
    const salt = newSalt();
    const h = await hashPin('2580', salt);
    expect(h).not.toContain('2580');
    expect(await checkPin('2580', salt, h)).toBe(true);
    expect(await checkPin('1234', salt, h)).toBe(false);
    expect(await hashPin('2580', newSalt())).not.toBe(h);
  });
});
