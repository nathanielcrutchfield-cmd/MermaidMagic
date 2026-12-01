// Upgrades saved games from older versions. One step per version; never lose progress.
import { SCHEMA_VERSION, type GameState } from './game';
import { completeLook } from '../content/cosmetics';
import { newChore } from '../content/chores';
import { lookFromIcon, RENAMED_LOOKS } from '../content/family';

type Old = Record<string, unknown>;

export function migrate(saved: Old, from: number): GameState {
  let s = { ...saved };
  if (from < 2) {
    // v1 → v2: introSeen flag became a list of story moments seen.
    s.seenBeats = s.introSeen ? ['intro'] : [];
    s.lastWelcomeDay = '';
    delete s.introSeen;
  }
  // v2 → v3 (and every later version): new Dress Up categories get their default.
  s.look = completeLook(s.look as never);
  // v3 → v4: the twin can be renamed and dressed.
  if (!s.twinLook) s.twinLook = {};
  if (typeof s.twinNameCustom !== 'string') s.twinNameCustom = '';
  // v4 → v5: chores get days, rewards, approval and pause settings.
  if (Array.isArray(s.chores)) s.chores = (s.chores as Record<string, unknown>[]).map((c) => newChore(String(c.id), c as never));
  // v5 → v6: family members are drawn characters instead of emoji.
  if (Array.isArray(s.family)) s.family = (s.family as Record<string, unknown>[]).map((f) => (f.look ? f : { ...f, look: lookFromIcon(f.icon as string) }));
  // Puppy and kitty were replaced by sea pets.
  if (Array.isArray(s.family)) s.family = (s.family as Record<string, unknown>[]).map((f) => (RENAMED_LOOKS[f.look as string] ? { ...f, look: RENAMED_LOOKS[f.look as string] } : f));
  // v6 → v7: order tickets.
  if (typeof s.ordersToday !== 'number') s.ordersToday = 0;
  if (typeof s.orderShellsToday !== 'number') s.orderShellsToday = 0;
  s.schemaVersion = SCHEMA_VERSION;
  return s as unknown as GameState;
}
