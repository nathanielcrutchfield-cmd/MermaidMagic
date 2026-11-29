// Screen state that is NOT saved (which tab is open, pop-ups, etc).
import { create } from 'zustand';
import type { CategoryId } from '../content/cosmetics';
import type { Routine } from '../content/chores';
import type { Page } from '../lib/story';

export type Tab = 'home' | 'chores' | 'dress' | 'rescue' | 'town';
export type Modal = null | 'story' | 'gate' | 'parent';

const h = new Date().getHours();

type UI = {
  tab: Tab; dressCat: CategoryId; routine: Routine; modal: Modal;
  /** Level-up message to celebrate when the grown-up closes their panel. */
  later: string;
  /** False until Play is tapped on the title screen. */
  started: boolean;
  toast: { text: string; n: number } | null;
  /** Story pages being shown; replay = "Story so far" (nothing gets marked as seen). */
  story: { pages: Page[]; replay: boolean } | null;
  set: (p: Partial<Omit<UI, 'set'>>) => void;
};

export const useUI = create<UI>((set) => ({
  tab: 'home',
  dressCat: 'skin',
  routine: h < 11 ? 'morning' : h < 17 ? 'after' : 'bed',
  modal: null,
  later: '',
  started: false,
  toast: null,
  story: null,
  set: (p) => set(p),
}));
