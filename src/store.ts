// All saved game state lives here. Every change is saved to the device automatically.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { idbStorage } from './lib/storage';
import * as G from './lib/game';
import { migrate } from './lib/migrate';

export const SAVE_KEY = 'mermaid-magic';

type Store = G.GameState & {
  /** Replace state using one of the pure rule functions in lib/game.ts. */
  apply: (fn: (s: G.GameState) => G.GameState) => void;
  resetAll: () => void;
};

const pick = (s: Store): G.GameState => {
  const { apply: _a, resetAll: _r, ...rest } = s;
  return rest;
};

export const useGame = create<Store>()(
  persist(
    (set, get) => ({
      ...G.freshState(),
      apply: (fn) => set(fn(pick(get()))),
      resetAll: () => set({ ...G.freshState(), seenBeats: ['intro'] }),
    }),
    {
      name: SAVE_KEY,
      version: G.SCHEMA_VERSION,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => pick(s),
      migrate: (persisted, version) => migrate(persisted as Record<string, unknown>, version),
      onRehydrateStorage: () => (state) => {
        state?.apply((s) => G.dailyReset(s));
      },
    },
  ),
);

export const gameState = () => pick(useGame.getState());
