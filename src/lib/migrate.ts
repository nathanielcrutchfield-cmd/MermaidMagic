// Upgrades saved games from older versions. One step per version; never lose progress.
import { SCHEMA_VERSION, type GameState } from './game';

type Old = Record<string, unknown>;

export function migrate(saved: Old, from: number): GameState {
  let s = { ...saved };
  if (from < 2) {
    // v1 → v2: introSeen flag became a list of story moments seen.
    s.seenBeats = s.introSeen ? ['intro'] : [];
    s.lastWelcomeDay = '';
    delete s.introSeen;
  }
  s.schemaVersion = SCHEMA_VERSION;
  return s as unknown as GameState;
}
