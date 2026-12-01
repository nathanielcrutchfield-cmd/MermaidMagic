import { describe, it, expect } from 'vitest';
import { opposite, twinName, resolveLook, hexToHsl } from '../src/lib/twin';
import { DEFAULT_LOOK } from '../src/content/cosmetics';

describe('evil twin', () => {
  it('name is spelled backwards', () => {
    expect(twinName('Marina')).toBe('Aniram');
    expect(twinName('  ')).toBe('Shadow');
  });

  it('colours flip to the other side of the wheel and go dark', () => {
    const [h] = hexToHsl('#F8B4D9'); // pink
    const m = opposite('#F8B4D9').match(/hsl\((\d+),(\d+)%,(\d+)%\)/)!;
    expect(Math.abs(Number(m[1]) - ((h + 180) % 360))).toBeLessThanOrEqual(1);
    expect(Number(m[3])).toBeLessThanOrEqual(32);
  });

  it('rainbow becomes a dark purple', () => expect(opposite('rainbow')).toBe('#2A1B3D'));

  it('styles flip to the other end of each list; skin stays the same', () => {
    const me = resolveLook(DEFAULT_LOOK);
    const twin = resolveLook(DEFAULT_LOOK, true);
    expect(twin.skin).toBe(me.skin);
    expect(twin.hairStyle).toBe(7); // Long ↔ Braids (last in the list)
    expect(twin.tailStyle).toBe(3); // Classic ↔ Double Fins
  });

  it('gets a shark only if the child has a pet', () => {
    expect(resolveLook(DEFAULT_LOOK, true).pet).toBe('');
    expect(resolveLook({ ...DEFAULT_LOOK, pet: 'crab' }, true).pet).toBe('shark');
  });
});
