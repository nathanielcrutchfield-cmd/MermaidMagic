// Pure game rules. No React, no storage: easy to test.
import { CHORE_REWARD, RESCUE_COSTS, TIERS, TEST_GIFT } from '../content/economy';
import { CATEGORIES, DEFAULT_LOOK, findOption, ownedKey, type CategoryId, type Look } from '../content/cosmetics';
import { defaultChores, type Chore, type Routine } from '../content/chores';
import { DEFAULT_FAMILY, type FamilyMember } from '../content/family';

export const SCHEMA_VERSION = 4;
export type ChoreStatus = 'pending' | 'done';

export type GameState = {
  schemaVersion: number;
  /** Story moments already shown (see content/story.ts). */
  seenBeats: string[];
  /** Last day the "welcome back" card was shown. */
  lastWelcomeDay: string;
  mermaidName: string;
  look: Look;
  /** Parts of the twin the child chose herself (the rest is her automatic opposite). */
  twinLook: Partial<Look>;
  /** The twin's name if the child renamed her ('' = mermaid name backwards). */
  twinNameCustom: string;
  owned: string[];
  shells: number;
  sparkle: number;
  family: FamilyMember[];
  rescued: string[];
  day: string;
  status: Record<string, ChoreStatus>;
  chores: Chore[];
  nextChoreId: number;
};

/** Local calendar date, e.g. "2026-11-29". */
export function todayKey(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function freshState(day = todayKey()): GameState {
  const chores = defaultChores();
  return {
    schemaVersion: SCHEMA_VERSION,
    seenBeats: [],
    lastWelcomeDay: '',
    mermaidName: 'Marina',
    look: { ...DEFAULT_LOOK },
    twinLook: {},
    twinNameCustom: '',
    owned: [],
    shells: 0,
    sparkle: 0,
    family: DEFAULT_FAMILY.map((f) => ({ ...f })),
    rescued: [],
    day,
    status: {},
    chores,
    nextChoreId: chores.length,
  };
}

export function tierIndex(sparkle: number): number {
  let t = 0;
  TIERS.forEach((x, i) => { if (sparkle >= x.at) t = i; });
  return t;
}

/** Progress toward the next tier, for the header meter. */
export function tierProgress(sparkle: number) {
  const t = tierIndex(sparkle);
  const cur = TIERS[t], next = TIERS[t + 1];
  return {
    name: cur.name,
    next: next ? { name: next.name, needed: next.at - sparkle } : null,
    percent: next ? ((sparkle - cur.at) / (next.at - cur.at)) * 100 : 100,
  };
}

/** New day → every chore is undone again. Earned things are never touched. */
export function dailyReset(s: GameState, day = todayKey()): GameState {
  return s.day === day ? s : { ...s, day, status: {} };
}

export const choresFor = (s: GameState, r: Routine) => s.chores.filter((c) => c.routine === r);

/** Bedtime is finished when every bedtime chore is approved. */
export function isAsleep(s: GameState): boolean {
  const bed = choresFor(s, 'bed');
  return bed.length > 0 && bed.every((c) => s.status[c.id] === 'done');
}

export function markDone(s: GameState, id: string): GameState {
  if (s.status[id] || !s.chores.some((c) => c.id === id)) return s;
  return { ...s, status: { ...s.status, [id]: 'pending' } };
}

/** Returns the new state and, if the child reached a new sparkle level, its name. */
export function approve(s: GameState, id: string): { state: GameState; newTier?: string } {
  if (s.status[id] !== 'pending') return { state: s };
  const before = tierIndex(s.sparkle);
  const state = {
    ...s,
    status: { ...s.status, [id]: 'done' as const },
    shells: s.shells + CHORE_REWARD.shells,
    sparkle: s.sparkle + CHORE_REWARD.sparkle,
  };
  const after = tierIndex(state.sparkle);
  return { state, newTier: after > before ? TIERS[after].name : undefined };
}

export function approveAll(s: GameState): { state: GameState; newTier?: string } {
  let state = s, newTier: string | undefined;
  for (const c of s.chores) {
    const r = approve(state, c.id);
    state = r.state;
    newTier = r.newTier ?? newTier;
  }
  return { state, newTier };
}

/** "Not yet": back to undone, no penalty. */
export function reject(s: GameState, id: string): GameState {
  if (!(id in s.status)) return s;
  const status = { ...s.status };
  delete status[id];
  return { ...s, status };
}

export const isOwned = (s: GameState, cat: CategoryId, id: string) =>
  !findOption(cat, id).option.cost || s.owned.includes(ownedKey(cat, id));

export type PickResult =
  | { kind: 'wear'; state: GameState }
  | { kind: 'bought'; state: GameState }
  | { kind: 'tooPoor'; missing: number; state: GameState };

/** Tap an option in Dress Up: wear it, buy-and-wear it, or explain it costs too much. */
export function pickOption(s: GameState, cat: CategoryId, id: string): PickResult {
  const { option } = findOption(cat, id);
  if (isOwned(s, cat, id)) return { kind: 'wear', state: { ...s, look: { ...s.look, [cat]: id } } };
  const cost = option.cost ?? 0;
  if (s.shells < cost) return { kind: 'tooPoor', missing: cost - s.shells, state: s };
  return {
    kind: 'bought',
    state: { ...s, shells: s.shells - cost, owned: [...s.owned, ownedKey(cat, id)], look: { ...s.look, [cat]: id } },
  };
}

export const rescueCost = (s: GameState, memberId: string) =>
  RESCUE_COSTS[s.family.findIndex((f) => f.id === memberId)] ?? RESCUE_COSTS[RESCUE_COSTS.length - 1];

/** Pop a bubble. Sparkle is NOT spent: it is a level, not money. */
export function popBubble(s: GameState, memberId: string): { ok: true; state: GameState } | { ok: false; missing: number } {
  const cost = rescueCost(s, memberId);
  if (s.rescued.includes(memberId)) return { ok: true, state: s };
  if (s.sparkle < cost) return { ok: false, missing: cost - s.sparkle };
  return { ok: true, state: { ...s, rescued: [...s.rescued, memberId] } };
}

export const allRescued = (s: GameState) => s.family.every((f) => s.rescued.includes(f.id));

export function addChore(s: GameState, c: { routine: Routine; icon: string; plainName: string; funName: string }): GameState {
  const plainName = c.plainName.trim();
  if (!plainName) return s;
  const chore: Chore = {
    id: 'c' + s.nextChoreId,
    routine: c.routine,
    icon: c.icon.trim() || '⭐',
    plainName,
    funName: c.funName.trim() || plainName,
  };
  return { ...s, chores: [...s.chores, chore], nextChoreId: s.nextChoreId + 1 };
}

export function deleteChore(s: GameState, id: string): GameState {
  return { ...reject(s, id), chores: s.chores.filter((c) => c.id !== id) };
}

export function renameFamily(s: GameState, id: string, name: string): GameState {
  return { ...s, family: s.family.map((f) => (f.id === id ? { ...f, name: name || 'Family' } : f)) };
}

export function giveTest(s: GameState, what: 'shells' | 'sparkle'): { state: GameState; newTier?: string } {
  if (what === 'shells') return { state: { ...s, shells: s.shells + TEST_GIFT.shells } };
  const before = tierIndex(s.sparkle);
  const state = { ...s, sparkle: s.sparkle + TEST_GIFT.sparkle };
  const after = tierIndex(state.sparkle);
  return { state, newTier: after > before ? TIERS[after].name : undefined };
}

export const categoryOptions = (cat: CategoryId) => CATEGORIES[cat].options;
