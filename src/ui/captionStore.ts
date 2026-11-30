import { create } from 'zustand';

/** The word bubble on screen right now. */
export const useCaption = create<{ text: string; n: number }>(() => ({ text: '', n: 0 }));
export const showCaption = (text: string) => useCaption.setState({ text, n: Date.now() });
