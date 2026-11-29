import { useEffect, useState } from 'react';

/** Scale so the scene fills the screen height (and width if wider); the rest scrolls sideways. */
export function useStageScale(w: number, h: number) {
  const calc = () => Math.max(window.innerWidth / w, window.innerHeight / h);
  const [k, setK] = useState(calc);
  useEffect(() => {
    const on = () => setK(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  });
  return k;
}
