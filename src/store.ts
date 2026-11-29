// All saved game state lives here. Every change is saved to the device automatically.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { idbStorage } from './lib/storage';
import * as G from './lib/game';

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
      resetAll: () => set({ ...G.freshState(), introSeen: true }),
    }),
    {
      name: SAVE_KEY,
      version: G.SCHEMA_VERSION,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => pick(s),
      // Future schema changes go here, one step per version.
      migrate: (persisted) => persisted as G.GameState,
      onRehydrateStorage: () => (state) => {
        state?.apply((s) => G.dailyReset(s));
      },
    },
  ),
);

export const gameState = () => pick(useGame.getState());
