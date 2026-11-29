// Pretend outfit she wears around town (not saved: it's dress-up play, free).
import { create } from 'zustand';
import type { WearSlot } from '../lib/town';

type TownStore = { wear: Partial<Record<WearSlot, string>>; toggleWear: (slot: WearSlot, kind: string) => boolean };

export const useTown = create<TownStore>((set, get) => ({
  wear: {},
  /** Put it on (or take it off if she already wears it). Returns true if now wearing it. */
  toggleWear: (slot, kind) => {
    const on = get().wear[slot] !== kind;
    set({ wear: { ...get().wear, [slot]: on ? kind : undefined } });
    return on;
  },
}));
