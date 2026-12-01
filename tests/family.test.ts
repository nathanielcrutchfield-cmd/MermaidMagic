import { describe, it, expect } from 'vitest';
import { DEFAULT_FAMILY, FAMILY_LOOKS, lookFromIcon } from '../src/content/family';
import { CATEGORIES, type CategoryId } from '../src/content/cosmetics';
import { migrate } from '../src/lib/migrate';
import * as G from '../src/lib/game';

describe('family looks', () => {
  it('every default member has a real look', () => {
    for (const f of DEFAULT_FAMILY) expect(FAMILY_LOOKS[f.look]).toBeDefined();
  });
  it('every merperson look only uses real Dress Up options', () => {
    for (const [id, f] of Object.entries(FAMILY_LOOKS)) {
      for (const [cat, opt] of Object.entries(f.person?.look ?? {})) {
        expect(CATEGORIES[cat as CategoryId].options.some((o) => o.id === opt), `${id} ${cat}=${opt}`).toBe(true);
      }
    }
  });
  it('old emoji family members get matching drawn looks (save v5 → v6)', () => {
    const v5 = { ...G.freshState(), family: [{ id: 'f0', name: 'Nana', icon: '👵' }, { id: 'f3', name: 'Rex', icon: '🐶' }, { id: 'f9', name: '?', icon: '🦄' }] } as unknown as Record<string, unknown>;
    const s = migrate(v5, 5);
    expect(s.family.map((f) => f.look)).toEqual(['grandma', 'dolphin', 'mom']);
    expect(s.family[0].name).toBe('Nana');
    expect(lookFromIcon('👨')).toBe('dad');
  });
  it('saved puppy and kitty become sea pets', () => {
    const v6 = { ...G.freshState(), family: [{ id: 'f3', name: 'Puppy', look: 'puppy' }, { id: 'f4', name: 'Kit', look: 'kitty' }] } as unknown as Record<string, unknown>;
    expect(migrate(v6, 6).family.map((f) => f.look)).toEqual(['dolphin', 'axolotl']);
  });
  it('every pet look draws with the updated sea-life art', () => {
    for (const f of Object.values(FAMILY_LOOKS)) if (f.pet) expect(['dolphin', 'turtle', 'axolotl', 'octopus', 'fish', 'puffer', 'crab']).toContain(f.pet);
  });
  it('a grown-up can change a member\'s look', () => {
    expect(G.setFamilyLook(G.freshState(), 'f3', 'axolotl').family[3].look).toBe('axolotl');
  });
});
