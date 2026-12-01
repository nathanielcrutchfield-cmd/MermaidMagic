// Ocean Town memory: what's in every room and her pretend outfit. Saved on the device,
// so everything is where she left it after closing and reopening the app.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { idbStorage } from '../lib/storage';
import type { SceneState, WearSlot } from '../lib/town';

type TownStore = {
  wear: Partial<Record<WearSlot, string>>;
  scenes: Record<string, SceneState>;
  /** Current order ticket in each place (order kind). */
  tickets: Record<string, string>;
  setTicket: (placeId: string, kind: string) => void;
  toggleWear: (slot: WearSlot, kind: string) => boolean;
  saveScene: (placeId: string, s: SceneState) => void;
  resetTown: () => void;
};

export const useTown = create<TownStore>()(
  persist(
    (set, get) => ({
      wear: {},
      scenes: {},
      tickets: {},
      setTicket: (placeId, kind) => set({ tickets: { ...get().tickets, [placeId]: kind } }),
      /** Put it on (or take it off if she already wears it). Returns true if now wearing it. */
      toggleWear: (slot, kind) => {
        const on = get().wear[slot] !== kind;
        set({ wear: { ...get().wear, [slot]: on ? kind : undefined } });
        return on;
      },
      saveScene: (placeId, s) => set({ scenes: { ...get().scenes, [placeId]: s } }),
      resetTown: () => set({ wear: {}, scenes: {}, tickets: {} }),
    }),
    {
      name: 'mermaid-magic-town',
      version: 1,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => ({ wear: s.wear, scenes: s.scenes, tickets: s.tickets }),
    },
  ),
);
