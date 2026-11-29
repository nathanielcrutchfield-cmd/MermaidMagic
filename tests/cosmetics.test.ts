import { describe, it, expect } from 'vitest';
import { CATEGORIES, CATEGORY_IDS, DEFAULT_LOOK, completeLook } from '../src/content/cosmetics';
import { resolveLook } from '../src/lib/twin';
import { migrate } from '../src/lib/migrate';
import * as G from '../src/lib/game';

describe('Dress Up options', () => {
  it('every option id is unique within its category and the first option is free', () => {
    for (const k of CATEGORY_IDS) {
      const ids = CATEGORIES[k].options.map((o) => o.id);
      expect(new Set(ids).size, k).toBe(ids.length);
      expect(CATEGORIES[k].options[0].cost, k).toBeUndefined();
    }
  });
  it('every paired colour list exists', () => {
    for (const k of CATEGORY_IDS) {
      const pair = (CATEGORIES[k] as { pair?: string }).pair;
      if (pair) expect(CATEGORY_IDS).toContain(pair);
    }
  });
  it('old looks get the new categories filled in', () => {
    const old = { skin: 'cocoa', hairStyle: 'bun', hairColor: 'pink' };
    const full = completeLook(old as never);
    expect(full).toMatchObject({ skin: 'cocoa', hairStyle: 'bun', size: 'kid', brows: 'soft', top: 'shells', hat: 'none' });
  });
  it('save upgrade v2 → v3 keeps her look and adds the new parts', () => {
    const v2 = { ...G.freshState(), look: { skin: 'cocoa', hairStyle: 'bun' } } as unknown as Record<string, unknown>;
    const s = migrate(v2, 2);
    expect(s.look).toMatchObject({ skin: 'cocoa', hairStyle: 'bun', size: 'kid', mouth: 'smile' });
    expect(s.schemaVersion).toBe(3);
  });
});

describe('twin with the new options', () => {
  const look = { ...DEFAULT_LOOK, size: 'baby', hat: 'hat-beanie', glasses: 'glasses-heart', cheeks: 'freckles', top: 'tee', topColor: 'pink' };
  it('same size, no hat or glasses, angry brows, smirk, opposite top', () => {
    const t = resolveLook(look, true), me = resolveLook(look);
    expect(t.size).toBe('baby');
    expect(t.hat).toBeUndefined();
    expect(t.glasses).toBeUndefined();
    expect(t).toMatchObject({ brows: 'angry', mouth: 'smirk', cheeks: 'none' });
    expect(t.top).not.toBe(me.top);
    expect(t.topColor).not.toBe(me.topColor);
    expect(me).toMatchObject({ hat: 'hat-beanie', glasses: 'glasses-heart', top: 'tee' });
  });
  it('"none" means nothing is drawn', () => expect(resolveLook(DEFAULT_LOOK).hat).toBeUndefined());
});
