// Rules for the play places: drag, drop, combine, cook, eat, sit. Pure functions (tested).

export type Rect = { x: number; y: number; w: number; h: number };
export type Pt = { x: number; y: number };

export type Item = { id: string; kind: string; x: number; y: number; station?: string; home?: Pt; tool?: boolean; contents?: string[] };
export type MermaidState = { x: number; y: number; zone?: string; holding?: string };
export type SceneState = {
  items: Item[]; mermaid: MermaidState; nextId: number;
  /** What's inside machines that take several things (the smoothie maker). */
  pots?: Record<string, string[]>;
  /** layoutKey() of the room this was saved in. */
  layout?: string;
};

export type Station = Rect & { id: string; kind: string; slot: Pt; /** Takes several ingredients, then you tap it (blender). */ multi?: { max: number; makes: string; out: Pt; say: string } };
export type ZoneKind = 'seat' | 'slide' | 'pit' | 'trampoline' | 'wall';
export type Zone = Rect & { id: string; kind: ZoneKind; snap?: Pt; to?: Pt; path?: Pt[] };
export type Dispenser = Rect & { id: string; spawns: string; out: Pt; max?: number; say?: string };
/** What happens when a tool is dropped on the mermaid (salon). Applied by lib/salon.ts. */
export type MermaidEffect = { set?: { cat: string; id: string }; toggle?: { cat: string; id: string }; cycle?: { cat: string; dir: 1 | -1 }; say?: string };
/** Where a pretend outfit piece goes on the mermaid. */
export type WearSlot = 'hat' | 'glasses' | 'necklace' | 'fins';
/** A mix: if the bowl has all of these, it becomes `makes`. The biggest match wins. */
export type Mix = { needs: string[]; makes: string; say: string };
/** A mermaid friend you can serve food to. */
export type Customer = Rect & { id: string; name: string; look: Record<string, string> };

export type Recipe = { station?: string; target?: string; drop: string; makes: string; time?: number; say?: string };

/** A shelf, counter, table or floor that things settle onto. y = centre of an item resting there. */
export type Surface = { x1: number; x2: number; y: number };

export type PlaceRules = {
  stations: Station[];
  /** Things dropped in open water sink slowly onto the nearest surface below. */
  surfaces: Surface[];
  /** Lowest the mermaid's centre goes when she's let go (she floats, never stands on the floor). */
  swimMaxY: number;
  /** Where her shadow falls on the sea floor. */
  floorY: number;
  zones: Zone[];
  dispensers: Dispenser[];
  trash?: Rect;
  recipes: Recipe[];
  /** What a held item becomes when eaten/drunk (null = all gone). Missing = not edible. */
  eat: Record<string, string | null>;
  /** Tools that change the mermaid's look when dropped on her. */
  onMermaid?: Record<string, MermaidEffect>;
  /** Pretend outfit pieces: dropped on her, she wears them (free, while playing in town). */
  wearables?: Record<string, WearSlot>;
  /** Things that can go into a bowl or the blender. */
  ingredients?: string[];
  /** Item kinds that hold ingredients (mixing bowl). */
  containers?: string[];
  mixes?: Mix[];
  /** What an unknown mix becomes (so nothing ever "fails"). */
  mixFallback?: { makes: string; say: string };
  customers?: Customer[];
  start: { items: Omit<Item, 'id'>[]; mermaid: Pt };
};

/** Mermaid's tap/drop box: she is 160×264, positioned by her centre. */
export const MERMAID_SIZE = { w: 160, h: 264 };
const ITEM_REACH = 70;

export const inRect = (p: Pt, r: Rect) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
export const mermaidRect = (m: Pt): Rect => ({ x: m.x - MERMAID_SIZE.w / 2, y: m.y - MERMAID_SIZE.h / 2, w: MERMAID_SIZE.w, h: MERMAID_SIZE.h });

export function initialScene(rules: PlaceRules): SceneState {
  const items = rules.start.items.map((it, i) => ({ ...it, id: 'i' + i, home: it.tool ? { x: it.x, y: it.y } : undefined }));
  return { items, mermaid: { ...rules.start.mermaid }, nextId: items.length, pots: {} };
}

export type DropResult = {
  state: SceneState;
  /** Start cooking: after `time` ms call finishCook(itemId, makes). */
  cook?: { itemId: string; makes: string; time: number; say?: string };
  say?: string;
  sound?: 'pop' | 'trash' | 'magic' | 'grab';
  effect?: MermaidEffect;
  wear?: { slot: WearSlot; kind: string };
  served?: string;
  /** What kind of food was served (for order tickets). */
  servedKind?: string;
};

/** What a bowl of these ingredients turns into. */
export function mixResult(rules: PlaceRules, contents: string[]): { makes: string; say: string } {
  const best = (rules.mixes ?? [])
    .filter((m) => m.needs.every((n) => contents.includes(n)))
    .sort((a, b) => b.needs.length - a.needs.length)[0];
  return best ?? rules.mixFallback ?? { makes: 'batter', say: 'Mixed!' };
}

/** Where something let go at p comes to rest: the nearest surface underneath it. */
export function settle(rules: PlaceRules, p: Pt): Pt {
  const below = rules.surfaces.filter((sf) => p.x >= sf.x1 && p.x <= sf.x2 && sf.y >= p.y - 30).sort((a, b) => a.y - b.y)[0];
  return below ? { x: p.x, y: below.y } : p;
}

const update = (s: SceneState, id: string, patch: Partial<Item>): SceneState => ({
  ...s, items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
});
const remove = (s: SceneState, id: string): SceneState => ({
  ...s, items: s.items.filter((i) => i.id !== id), mermaid: s.mermaid.holding === id ? { ...s.mermaid, holding: undefined } : s.mermaid,
});

/** An item was dragged and let go at point p. */
export function dropItem(s: SceneState, rules: PlaceRules, id: string, p: Pt): DropResult {
  const item = s.items.find((i) => i.id === id);
  if (!item) return { state: s };
  // Let go of anything she was holding (dragging it out of her hand).
  if (s.mermaid.holding === id) s = { ...s, mermaid: { ...s.mermaid, holding: undefined } };

  if (rules.trash && inRect(p, rules.trash) && !item.tool) return { state: remove(s, id), sound: 'trash' };

  // Salon tools change her look, then go back to their spot.
  const fx = rules.onMermaid?.[item.kind];
  if (fx && inRect(p, mermaidRect(s.mermaid))) {
    const home = item.home ?? settle(rules, p);
    return { state: update(s, id, { x: home.x, y: home.y, station: undefined }), effect: fx, say: fx.say, sound: 'magic' };
  }

  // Pretend outfit pieces: she wears it, it goes back on the shelf.
  const slot = rules.wearables?.[item.kind];
  if (slot && inRect(p, mermaidRect(s.mermaid))) {
    const home = item.home ?? settle(rules, p);
    return { state: update(s, id, { x: home.x, y: home.y, station: undefined }), wear: { slot, kind: item.kind }, sound: 'magic' };
  }

  // Ingredients go into a bowl…
  if (rules.ingredients?.includes(item.kind)) {
    const bowl = s.items.find((o) => o.id !== id && rules.containers?.includes(o.kind) && (o.contents?.length ?? 0) < 6 && Math.hypot(o.x - p.x, o.y - p.y) < 85);
    if (bowl) {
      let st = update(s, bowl.id, { contents: [...(bowl.contents ?? []), item.kind] });
      st = item.tool && item.home ? update(st, id, { x: item.home.x, y: item.home.y }) : remove(st, id);
      return { state: st, sound: 'pop' };
    }
    // …or into the blender.
    const blender = rules.stations.find((st) => st.multi && inRect(p, st));
    if (blender) {
      const pot = s.pots?.[blender.id] ?? [];
      if (pot.length < blender.multi!.max) {
        let st: SceneState = { ...s, pots: { ...s.pots, [blender.id]: [...pot, item.kind] } };
        st = item.tool && item.home ? update(st, id, { x: item.home.x, y: item.home.y }) : remove(st, id);
        return { state: st, sound: 'pop' };
      }
    }
  }

  // Serve food to a mermaid friend.
  const friend = rules.customers?.find((c) => inRect(p, c));
  if (friend && item.kind in rules.eat) {
    const after = rules.eat[item.kind];
    const st = after === null ? remove(s, id) : update(s, id, { kind: after, ...settle(rules, { x: friend.x + friend.w + 40, y: friend.y + friend.h / 2 }) });
    return { state: st, served: friend.id, servedKind: item.kind, sound: 'magic' };
  }

  // Drop it onto another item to combine (milk on coffee → latte).
  const target = s.items.find((o) => o.id !== id && o.id !== s.mermaid.holding && Math.hypot(o.x - p.x, o.y - p.y) < ITEM_REACH && rules.recipes.some((r) => r.target === o.kind && r.drop === item.kind));
  if (target) {
    const recipe = rules.recipes.find((r) => r.target === target.kind && r.drop === item.kind)!;
    let st = update(s, target.id, { kind: recipe.makes });
    st = item.tool && item.home ? update(st, id, { x: item.home.x, y: item.home.y, station: undefined }) : remove(st, id);
    return { state: st, say: recipe.say, sound: 'magic' };
  }

  // Combine with what the mermaid is holding.
  const held = s.items.find((i) => i.id === s.mermaid.holding);
  if (held) {
    const recipe = rules.recipes.find((r) => r.target === held.kind && r.drop === item.kind);
    if (recipe && inRect(p, mermaidRect(s.mermaid))) {
      let st = update(s, held.id, { kind: recipe.makes });
      st = item.tool && item.home ? update(st, id, { x: item.home.x, y: item.home.y }) : remove(st, id);
      return { state: st, say: recipe.say, sound: 'magic' };
    }
  }

  // Put it in a machine that can use it.
  const station = rules.stations.find((st) => inRect(p, st) && !st.multi);
  if (station) {
    // A bowl of un-stirred ingredients mixes itself on the way into the oven.
    let dropKind = item.kind;
    if (rules.containers?.includes(item.kind) && item.contents?.length) {
      dropKind = mixResult(rules, item.contents).makes;
      s = update(s, id, { kind: dropKind, contents: [] });
    }
    const recipe = rules.recipes.find((r) => r.station === station.kind && r.drop === dropKind);
    const busy = s.items.some((i) => i.station === station.id && i.id !== id);
    if (recipe && !busy) {
      return {
        state: update(s, id, { x: station.slot.x, y: station.slot.y, station: station.id }),
        cook: { itemId: id, makes: recipe.makes, time: recipe.time ?? 1500, say: recipe.say },
        sound: 'pop',
      };
    }
  }

  // Hand it to the mermaid.
  if (inRect(p, mermaidRect(s.mermaid))) {
    const prev = s.mermaid.holding;
    let st = update(s, id, { station: undefined });
    if (prev && prev !== id) st = update(st, prev, { x: s.mermaid.x + 110, y: s.mermaid.y + 100 });
    return { state: { ...st, mermaid: { ...st.mermaid, holding: id } }, sound: 'grab' };
  }

  const rest = settle(rules, p);
  return { state: update(s, id, { x: rest.x, y: rest.y, station: undefined }) };
}

/** Cooking finished: only changes the item if it is still in the machine. */
export function finishCook(s: SceneState, id: string, makes: string): SceneState {
  const item = s.items.find((i) => i.id === id);
  return item?.station ? update(s, id, { kind: makes }) : s;
}

/** Tap the item she's holding: eat or drink it. */
export function eatHeld(s: SceneState, rules: PlaceRules): { state: SceneState; ate: boolean } {
  const item = s.items.find((i) => i.id === s.mermaid.holding);
  if (!item || !(item.kind in rules.eat)) return { state: s, ate: false };
  const after = rules.eat[item.kind];
  return { state: after === null ? remove(s, item.id) : update(s, item.id, { kind: after }), ate: true };
}

/** The mermaid was dragged and let go at p: snap into seats, slides, ball pits… */
export function dropMermaid(s: SceneState, rules: PlaceRules, p: Pt): { state: SceneState; zone?: Zone } {
  const zone = rules.zones.find((z) => inRect(p, z));
  const at = zone?.snap ?? { x: p.x, y: Math.min(p.y, rules.swimMaxY) };
  const end = zone?.kind === 'slide' && zone.to ? zone.to : at;
  return { state: { ...s, mermaid: { ...s.mermaid, x: end.x, y: end.y, zone: zone?.id } }, zone };
}

/** Tap a cup stack, bowl, display case…: a new item appears (up to a limit). */
export function spawn(s: SceneState, rules: PlaceRules, dispenserId: string): SceneState {
  const d = rules.dispensers.find((x) => x.id === dispenserId);
  if (!d) return s;
  if (s.items.filter((i) => i.kind === d.spawns).length >= (d.max ?? 6)) return s;
  const n = s.nextId;
  const jitter = ((n * 37) % 40) - 20;
  return { ...s, nextId: n + 1, items: [...s.items, { id: 'i' + n, kind: d.spawns, x: d.out.x + jitter, y: d.out.y }] };
}

/** Tap a bowl with ingredients in it: stir it into batter or dough. */
export function stir(s: SceneState, rules: PlaceRules, id: string): { state: SceneState; say?: string } {
  const bowl = s.items.find((i) => i.id === id);
  if (!bowl || !rules.containers?.includes(bowl.kind) || !bowl.contents?.length) return { state: s };
  const r = mixResult(rules, bowl.contents);
  return { state: update(s, id, { kind: r.makes, contents: [] }), say: r.say };
}

/** Tap the blender: whatever is inside becomes a smoothie (keeps the fruit list for its colour). */
export function blend(s: SceneState, rules: PlaceRules, stationId: string): { state: SceneState; say?: string; made?: string } {
  const st = rules.stations.find((x) => x.id === stationId);
  const pot = s.pots?.[stationId] ?? [];
  if (!st?.multi || !pot.length) return { state: s };
  const n = s.nextId;
  const item: Item = { id: 'i' + n, kind: st.multi.makes, x: st.multi.out.x, y: st.multi.out.y, contents: pot };
  return { state: { ...s, nextId: n + 1, items: [...s.items, item], pots: { ...s.pots, [stationId]: [] } }, say: st.multi.say, made: item.id };
}

/** After reopening the app: anything left in a machine has finished cooking. */
export function finishAll(s: SceneState, rules: PlaceRules): SceneState {
  let changed = false;
  const items = s.items.map((i) => {
    if (!i.station) return i;
    const st = rules.stations.find((x) => x.id === i.station);
    const r = st && rules.recipes.find((rc) => rc.station === st.kind && rc.drop === i.kind && rc.makes !== i.kind);
    if (!r) return i;
    changed = true;
    return { ...i, kind: r.makes };
  });
  return changed ? { ...s, items } : s;
}

/** A new item of this kind appears at `at` (fridge shelves, cupboards). Stops at `max` of that kind. */
export function spawnKind(s: SceneState, rules: PlaceRules, kind: string, at: Pt, max = 6): SceneState {
  if (s.items.filter((i) => i.kind === kind).length >= max) return s;
  const n = s.nextId;
  const p = settle(rules, at);
  return { ...s, nextId: n + 1, items: [...s.items, { id: 'i' + n, kind, x: p.x + ((n * 37) % 40) - 20, y: p.y }] };
}

/** Eat or drink an item where it is (tap food on a table). */
export function eatItem(s: SceneState, rules: PlaceRules, id: string): { state: SceneState; ate: boolean } {
  const item = s.items.find((i) => i.id === id);
  if (!item || !(item.kind in rules.eat) || item.station) return { state: s, ate: false };
  const after = rules.eat[item.kind];
  return { state: after === null ? remove(s, id) : update(s, id, { kind: after, contents: undefined }), ate: true };
}

/** A fingerprint of a room's layout. Saved rooms from a different layout are reset (shelves may have moved). */
export function layoutKey(rules: PlaceRules): string {
  const parts = [
    rules.start.mermaid.x, rules.start.mermaid.y,
    ...rules.start.items.flatMap((i) => [i.kind, i.x, i.y]),
    ...rules.surfaces.flatMap((sf) => [sf.x1, sf.x2, sf.y]),
    ...rules.stations.flatMap((st) => [st.id, st.x, st.y]),
  ].join('|');
  let h = 0;
  for (let i = 0; i < parts.length; i++) h = (h * 31 + parts.charCodeAt(i)) | 0;
  return String(h >>> 0);
}
