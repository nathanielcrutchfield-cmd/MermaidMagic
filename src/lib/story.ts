// Decides which story card to show. Pure functions, so they can be tested.
import { AFTER_CHAPTER_TAUNT, BEATS, CHAPTER_DONE, GREETINGS, RESCUE_LINES, TWIN_TAUNTS, type Art, type BeatText } from '../content/story';
import { allRescued, rescueCost, type GameState } from './game';
import { twinName } from './twin';

export type Page = { id: string; art: Art; title: string; text: string; button?: string; familyId?: string };

function fill(t: string, s: GameState, name = '') {
  return t.replace(/\{me\}/g, s.mermaidName.trim() || 'Mermaid').replace(/\{twin\}/g, twinName(s.mermaidName)).replace(/\{name\}/g, name);
}
const page = (s: GameState, id: string, art: Art, b: BeatText, name = '', familyId?: string): Page => ({
  id, art, familyId, title: fill(b.title, s, name), text: fill(b.text, s, name), button: b.button,
});

/** Every story moment that has happened so far, in story order. */
export function earnedPages(s: GameState): Page[] {
  const pages = BEATS.filter((b) => b.when(s)).map((b) => page(s, b.id, b.art, b.text));
  // Rescues, in the order they happened.
  s.rescued.forEach((fid, i) => {
    const f = s.family.find((x) => x.id === fid);
    if (f) pages.push(page(s, `rescue:${fid}`, 'family', RESCUE_LINES[Math.min(i, RESCUE_LINES.length - 1)], f.name, fid));
  });
  if (allRescued(s)) pages.push(page(s, 'chapter-1-done', 'both', CHAPTER_DONE));
  return pages;
}

/** Story moments that happened but haven't been shown yet. */
export const newPages = (s: GameState) => earnedPages(s).filter((p) => !s.seenBeats.includes(p.id));

/** Pages already seen, for "Story so far". */
export const seenPages = (s: GameState) => earnedPages(s).filter((p) => s.seenBeats.includes(p.id));

function dayNumber(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/** Short daily card: greeting, a twin taunt that changes each day, and the next goal. */
export function welcomePage(s: GameState, day: string, hour: number): Page {
  const greet = hour < 12 ? GREETINGS.morning : hour < 17 ? GREETINGS.afternoon : GREETINGS.evening;
  let goal: string;
  if (allRescued(s)) goal = 'Your whole family is safe! Keep doing chores to unlock new things.';
  else {
    const next = s.family.find((f) => !s.rescued.includes(f.id))!;
    const need = rescueCost(s, next.id) - s.sparkle;
    goal = need <= 0 ? `${next.name}'s bubble is ready to pop! Tap Rescue! 🫧` : `Earn ${need} more sparkle to save ${next.name}!`;
  }
  const taunt = allRescued(s) ? AFTER_CHAPTER_TAUNT : TWIN_TAUNTS[dayNumber(day) % TWIN_TAUNTS.length];
  return { id: 'welcome', art: 'twin', title: fill(greet, s), text: `${fill(taunt, s)} ${goal}`, button: "Let's play! 🐚" };
}

/** What to show when the app opens or something happens: new story moments first, else once-a-day welcome. */
export function storyToShow(s: GameState, day: string, hour: number): Page[] {
  const fresh = newPages(s);
  if (fresh.length) return fresh;
  if (s.lastWelcomeDay !== day) return [welcomePage(s, day, hour)];
  return [];
}

/** Record that these pages were shown. */
export function markShown(s: GameState, pages: Page[], day: string): GameState {
  const ids = pages.map((p) => p.id).filter((id) => id !== 'welcome');
  return { ...s, seenBeats: [...new Set([...s.seenBeats, ...ids])], lastWelcomeDay: day };
}
