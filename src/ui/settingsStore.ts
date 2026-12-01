// Grown-up settings, saved on the device.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { idbStorage } from '../lib/storage';

type Settings = {
  /** Read words out loud as well as showing them. Off: kids read the words themselves. */
  voice: boolean;
  /** Grown-up PIN (salted hash only). Empty = not set yet. */
  pinHash: string;
  pinSalt: string;
  set: (p: Partial<Omit<Settings, 'set'>>) => void;
};

export const useSettings = create<Settings>()(
  persist((set) => ({ voice: false, pinHash: '', pinSalt: '', set: (p) => set(p) }), {
    name: 'mermaid-magic-settings',
    storage: createJSONStorage(() => idbStorage),
    partialize: (s) => ({ voice: s.voice, pinHash: s.pinHash, pinSalt: s.pinSalt }),
  }),
);
