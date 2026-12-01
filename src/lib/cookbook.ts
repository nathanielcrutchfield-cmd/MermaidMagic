// Builds cookbook pages from a place's real recipes, so the book always matches the game.
import type { PlaceDef } from '../content/places/types';

export type Food = { kind: string; contents?: string[] };
/** How it's made: in a bowl/on a plate, then maybe in a machine. */
export type Via = 'bowl' | 'plate' | 'oven' | 'griddle' | 'stove' | 'toaster' | 'juicer' | 'coffee' | 'blender';
export type Recipe = { inputs: Food[]; via: Via[]; out: Food };

const STATION_VIA: Record<string, Via> = { oven: 'oven', griddle: 'griddle', stove: 'stove', toaster: 'toaster', juicer: 'juicer', coffee: 'coffee', blender: 'blender' };

export function cookbook(place: PlaceDef): Recipe[] {
  const r = place.rules;
  const out: Recipe[] = [];
  const seen = new Set<string>();
  const add = (x: Recipe) => {
    const key = x.inputs.map((i) => i.kind).sort().join('+') + '>' + x.out.kind;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(x);
  };
  const stationOf = (kind: string) => r.recipes.find((rc) => rc.station && rc.drop === kind && rc.makes !== kind);
  const mixMade = new Set((r.mixes ?? []).map((m) => m.makes));
  const shownMakes = new Set<string>();

  // Bowl / plate recipes (follow them into the oven or griddle when that's the next step).
  for (const m of r.mixes ?? []) {
    if (shownMakes.has(m.makes)) continue;
    shownMakes.add(m.makes);
    const container = (r.containers?.[0] ?? 'bowl') as Via;
    const next = stationOf(m.makes);
    const via: Via[] = [container];
    let made = m.makes;
    if (next && container === 'bowl') { via.push(STATION_VIA[r.stations.find((s) => s.kind === next.station)?.kind ?? 'oven'] ?? 'oven'); made = next.makes; }
    add({ inputs: m.needs.map((k) => ({ kind: k })), via, out: { kind: made } });
  }
  // One thing in a machine.
  for (const rc of r.recipes) {
    if (!rc.station || rc.drop === rc.makes || mixMade.has(rc.drop)) continue;
    add({ inputs: [{ kind: rc.drop }], via: [STATION_VIA[rc.station] ?? 'oven'], out: { kind: rc.makes } });
  }
  // A made plate food in a machine (cheese sandwich → grilled cheese).
  for (const rc of r.recipes) if (rc.station && mixMade.has(rc.drop) && r.containers?.[0] === 'plate') add({ inputs: [{ kind: rc.drop }], via: [STATION_VIA[rc.station] ?? 'griddle'], out: { kind: rc.makes } });
  // Put one thing on another.
  for (const rc of r.recipes) if (rc.target) add({ inputs: [{ kind: rc.target }, { kind: rc.drop }], via: [], out: { kind: rc.makes } });
  // Smoothies.
  for (const fruits of place.smoothies ?? []) add({ inputs: fruits.map((k) => ({ kind: k })), via: ['blender'], out: { kind: 'smoothie', contents: fruits } });
  return out;
}
