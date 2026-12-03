import { describe, it, expect } from 'vitest';
import { resolveLook, twinNameOf, twinName } from '../src/lib/twin';
import { DEFAULT_LOOK } from '../src/content/cosmetics';
import { cookbook } from '../src/lib/cookbook';
import { PLACES } from '../src/content/places';
import { CAFE } from '../src/content/places/cafe';
import { hasArt, ITEM_NAMES } from '../src/town/items';
import { migrate } from '../src/lib/migrate';
import * as G from '../src/lib/game';
import * as T from '../src/lib/town';

describe('designing the twin', () => {
  it('uses her own name if the child picked one', () => {
    expect(twinNameOf({ mermaidName: 'Marina', twinNameCustom: 'Nightshade' })).toBe('Nightshade');
    expect(twinNameOf({ mermaidName: 'Marina', twinNameCustom: '  ' })).toBe(twinName('Marina'));
  });
  it('picked parts are used as chosen; the rest stay the automatic opposite', () => {
    const auto = resolveLook(DEFAULT_LOOK, true);
    const t = resolveLook(DEFAULT_LOOK, true, { hairColor: 'mint', hat: 'hat-witch', mouth: 'grin', pet: 'axolotl' });
    expect(t.hair).toBe('#B4F0D6');
    expect(t.hat).toBe('hat-witch');
    expect(t.mouth).toBe('grin');
    expect(t.pet).toBe('axolotl');
    expect(t.tail).toBe(auto.tail);
    expect(t.brows).toBe('angry');
  });
  it('the twin keeps her dark crown unless hair clips are picked', () => {
    expect(resolveLook(DEFAULT_LOOK, true).twinCrown).toBe(true);
    expect(resolveLook(DEFAULT_LOOK, true, { acc: 'bow' }).twinCrown).toBe(false);
  });
  it('the twin gets a shark if the child has a pet', () => {
    expect(resolveLook({ ...DEFAULT_LOOK, pet: 'axolotl' }, true).pet).toBe('shark');
  });
  it('save upgrade v3 → v4 adds the twin fields', () => {
    const v3 = { ...G.freshState() } as Record<string, unknown>;
    delete v3.twinLook; delete v3.twinNameCustom;
    expect(migrate(v3, 3)).toMatchObject({ twinLook: {}, twinNameCustom: '', schemaVersion: 7 });
  });
});

describe('cookbook', () => {
  it('café book has Nate\'s cake and the strawberry smoothie', () => {
    const book = cookbook(CAFE);
    const cake = book.find((r) => r.out.kind === 'cake' && r.inputs.some((i) => i.kind === 'butter'));
    expect(cake?.inputs.map((i) => i.kind).sort()).toEqual(['butter', 'egg', 'flour']);
    expect(cake?.via).toEqual(['bowl', 'oven']);
    expect(book.some((r) => r.out.kind === 'smoothie' && r.inputs.map((i) => i.kind).join() === 'strawberry,milk,ice')).toBe(true);
  });
  it('every recipe in every book really works in the game', () => {
    for (const place of Object.values(PLACES)) {
      const R = place.rules;
      for (const r of cookbook(place)) {
        if (r.via[0] === 'bowl' || r.via[0] === 'plate') {
          const m = T.mixResult(R, r.inputs.map((i) => i.kind));
          const final = r.via[1] ? R.recipes.find((rc) => rc.station && rc.drop === m.makes)?.makes : m.makes;
          expect(final, `${place.id} ${r.out.kind}`).toBe(r.out.kind);
        }
        for (const f of [...r.inputs, r.out]) expect(hasArt(f.kind) && !!ITEM_NAMES[f.kind], f.kind).toBe(true);
      }
    }
  });
  it('the diner book has sandwiches', () => {
    expect(cookbook(PLACES.diner).some((r) => r.out.kind === 'sandwich-ham' && r.via[0] === 'plate')).toBe(true);
  });
});

describe('twin face is fully customizable', () => {
  it('picked eyebrows, cheeks, lips and eyes are used; unpicked stay sneaky', () => {
    const t = resolveLook(DEFAULT_LOOK, true, { brows: 'arched', cheeks: 'hearts', mouth: 'grin', eyes: 'sparkly' });
    expect(t).toMatchObject({ brows: 'arched', cheeks: 'hearts', mouth: 'grin', twinEyes: false });
    expect(resolveLook(DEFAULT_LOOK, true)).toMatchObject({ brows: 'angry', mouth: 'smirk', twinEyes: true });
  });
});
