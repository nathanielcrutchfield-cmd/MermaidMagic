// Screen state that is NOT saved (which tab is open, pop-ups, etc).
import { create } from 'zustand';
import type { CategoryId } from '../content/cosmetics';
import type { Routine } from '../content/chores';

export type Tab = 'home' | 'chores' | 'dress' | 'rescue';
export type Modal = null | 'intro' | 'gate' | 'parent';

const h = new Date().getHours();

type UI = {
  tab: Tab; dressCat: CategoryId; routine: Routine; modal: Modal;
  /** Level-up message to celebrate when the grown-up closes their panel. */
  later: string;
  toast: { text: string; n: number } | null;
  set: (p: Partial<Omit<UI, 'set'>>) => void;
};

export const useUI = create<UI>((set) => ({
  tab: 'home',
  dressCat: 'skin',
  routine: h < 11 ? 'morning' : h < 17 ? 'after' : 'bed',
  modal: null,
  later: '',
  toast: null,
  set: (p) => set(p),
}));
