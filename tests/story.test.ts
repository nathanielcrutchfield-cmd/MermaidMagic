import { describe, it, expect } from 'vitest';
import * as G from '../src/lib/game';
import { markShown, newPages, seenPages, storyToShow, welcomePage } from '../src/lib/story';
import { migrate } from '../src/lib/migrate';
import { TWIN_TAUNTS } from '../src/content/story';

const DAY = '2026-11-29';
const ids = (p: { id: string }[]) => p.map((x) => x.id);

describe('progressive story', () => {
  it('first launch shows only the intro', () => {
    expect(ids(storyToShow(G.freshState(DAY), DAY, 9))).toEqual(['intro']);
  });

  it('after the intro, the same day shows nothing more', () => {
    let s = G.freshState(DAY);
    s = markShown(s, storyToShow(s, DAY, 9), DAY);
    expect(storyToShow(s, DAY, 15)).toEqual([]);
  });

  it('next day with no new progress: a welcome card, not the intro again', () => {
    let s = G.freshState(DAY);
    s = markShown(s, storyToShow(s, DAY, 9), DAY);
    const next = storyToShow(s, '2026-11-30', 8);
    expect(ids(next)).toEqual(['welcome']);
    expect(next[0].title).toContain('Good morning, Marina');
    expect(next[0].text).toContain('Earn 5 more sparkle to save Mom');
  });

  it('new progress shows each moment once, in order', () => {
    let s = markShown(G.freshState(DAY), [{ id: 'intro' } as never], DAY);
    s = { ...s, sparkle: 6 };
    expect(ids(newPages(s))).toEqual(['first-sparkle', 'tier-shimmer']);
    s = markShown(s, newPages(s), DAY);
    expect(newPages(s)).toEqual([]);
  });

  it('rescues get their own page with the family member name, then the chapter ending', () => {
    let s = { ...G.freshState(DAY), seenBeats: ['intro', 'first-sparkle', 'tier-shimmer', 'tier-glitter', 'tier-super'], sparkle: 30 };
    s = { ...s, rescued: ['f1'] };
    const p = newPages(s);
    expect(ids(p)).toEqual(['rescue:f1']);
    expect(p[0].title).toBe('You saved Dad! 💖');
    s = markShown({ ...s, rescued: ['f1', 'f0', 'f2', 'f3'] }, [], DAY);
    expect(ids(newPages(s))).toEqual(['rescue:f1', 'rescue:f0', 'rescue:f2', 'rescue:f3', 'chapter-1-done']);
  });

  it('uses the twin name and never repeats the same taunt two days running', () => {
    const s = G.freshState(DAY);
    const a = welcomePage(s, '2026-12-01', 10).text, b = welcomePage(s, '2026-12-02', 10).text;
    expect(a).not.toBe(b);
    expect(a).toContain('Aniram');
    expect(TWIN_TAUNTS.length).toBeGreaterThan(5);
  });

  it('says when a bubble is ready to pop', () => {
    const s = { ...G.freshState(DAY), sparkle: 5 };
    expect(welcomePage(s, DAY, 18).text).toContain("Mom's bubble is ready to pop");
  });

  it('"Story so far" lists only what was already shown', () => {
    const s = markShown({ ...G.freshState(DAY), sparkle: 1 }, [{ id: 'intro' } as never], DAY);
    expect(ids(seenPages(s))).toEqual(['intro']);
  });
});

describe('save upgrade v1 → v2', () => {
  it('keeps all progress and remembers the intro was seen', () => {
    const v1 = { ...G.freshState(DAY), introSeen: true, shells: 40, sparkle: 7, rescued: ['f0'] } as Record<string, unknown>;
    delete v1.seenBeats; delete v1.lastWelcomeDay;
    const s = migrate(v1, 1);
    expect(s).toMatchObject({ shells: 40, sparkle: 7, rescued: ['f0'], seenBeats: ['intro'], schemaVersion: 3 });
    expect('introSeen' in s).toBe(false);
    // She will now see the story moments she earned before the update (but not the intro again).
    expect(ids(newPages(s))).toEqual(['first-sparkle', 'tier-shimmer', 'rescue:f0']);
  });
});
