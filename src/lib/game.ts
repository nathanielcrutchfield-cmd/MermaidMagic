// Pure game rules. No React, no storage: easy to test.
import { CHORE_REWARD, ORDER_REWARD, RESCUE_COSTS, TIERS, TEST_GIFT } from '../content/economy';
import { CATEGORIES, DEFAULT_LOOK, findOption, ownedKey, type CategoryId, type Look } from '../content/cosmetics';
import { defaultChores, newChore, type Chore, type Routine } from '../content/chores';
import { DEFAULT_FAMILY, type FamilyMember } from '../content/family';

export const SCHEMA_VERSION = 7;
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
  /** Order tickets finished today, and shells earned from them today (capped). */
  ordersToday: number;
  orderShellsToday: number;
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
    ordersToday: 0,
    orderShellsToday: 0,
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
  return s.day === day ? s : { ...s, day, status: {}, ordersToday: 0, orderShellsToday: 0 };
}

/** All chores in a list (grown-up view). */
export const choresFor = (s: GameState, r: Routine) => s.chores.filter((c) => c.routine === r);

/** Day of week (0 = Sunday) for a "2026-11-29" day key. */
export const weekday = (day: string) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };

/** The chores the child sees today: not paused, and today is one of its days. */
export const choresToday = (s: GameState, r?: Routine) =>
  s.chores.filter((c) => !c.paused && c.days.includes(weekday(s.day)) && (!r || c.routine === r));

/** Bedtime is finished when every bedtime chore is approved. */
export function isAsleep(s: GameState): boolean {
  const bed = choresToday(s, 'bed');
  return bed.length > 0 && bed.every((c) => s.status[c.id] === 'done');
}

/** Child taps a chore. Trusted chores (no approval needed) pay straight away. */
export function markDone(s: GameState, id: string): GameState {
  const c = s.chores.find((x) => x.id === id);
  if (s.status[id] || !c) return s;
  const pending = { ...s, status: { ...s.status, [id]: 'pending' as const } };
  return c.needsApproval ? pending : approve(pending, id).state;
}

/** Returns the new state and, if the child reached a new sparkle level, its name. */
export function approve(s: GameState, id: string): { state: GameState; newTier?: string } {
  if (s.status[id] !== 'pending') return { state: s };
  const c = s.chores.find((x) => x.id === id);
  const before = tierIndex(s.sparkle);
  const state = {
    ...s,
    status: { ...s.status, [id]: 'done' as const },
    shells: s.shells + (c?.shells ?? CHORE_REWARD.shells),
    sparkle: s.sparkle + (c?.sparkle ?? CHORE_REWARD.sparkle),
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

export function addChore(s: GameState, c: Partial<Chore> & { plainName: string }): GameState {
  if (!c.plainName.trim()) return s;
  return { ...s, chores: [...s.chores, newChore('c' + s.nextChoreId, c)], nextChoreId: s.nextChoreId + 1 };
}

/** Grown-up edits a chore (blank name is ignored). */
export function updateChore(s: GameState, id: string, patch: Partial<Chore>): GameState {
  if (patch.plainName !== undefined && !patch.plainName.trim()) return s;
  return { ...s, chores: s.chores.map((c) => (c.id === id ? newChore(id, { ...c, ...patch, plainName: patch.plainName ?? c.plainName }) : c)) };
}

/** Move a chore up or down within its list. */
export function moveChore(s: GameState, id: string, dir: -1 | 1): GameState {
  const c = s.chores.find((x) => x.id === id);
  if (!c) return s;
  const same = s.chores.filter((x) => x.routine === c.routine);
  const j = same.indexOf(c) + dir;
  if (j < 0 || j >= same.length) return s;
  const other = same[j];
  const chores = [...s.chores];
  const a = chores.indexOf(c), b = chores.indexOf(other);
  [chores[a], chores[b]] = [chores[b], chores[a]];
  return { ...s, chores };
}

export function deleteChore(s: GameState, id: string): GameState {
  return { ...reject(s, id), chores: s.chores.filter((c) => c.id !== id) };
}

export function setFamilyLook(s: GameState, id: string, look: string): GameState {
  return { ...s, family: s.family.map((f) => (f.id === id ? { ...f, look } : f)) };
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

/** An order ticket was served right: count it, and pay a shell if today's cap isn't reached. */
export function orderDone(s: GameState): { state: GameState; shells: number } {
  const shells = s.orderShellsToday < ORDER_REWARD.maxPerDay ? ORDER_REWARD.shells : 0;
  return { state: { ...s, ordersToday: s.ordersToday + 1, orderShellsToday: s.orderShellsToday + shells, shells: s.shells + shells }, shells };
}
