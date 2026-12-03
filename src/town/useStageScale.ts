import { useEffect, useState } from 'react';

/**
 * 'fill': cover the screen (the town street, which scrolls sideways).
 * 'fit': show the whole scene, whatever the screen shape (rooms, so every shelf is reachable).
 */
export function useStageScale(w: number, h: number, mode: 'fill' | 'fit' = 'fill') {
  const calc = () => (mode === 'fit' ? Math.min : Math.max)(window.innerWidth / w, window.innerHeight / h);
  const [k, setK] = useState(calc);
  useEffect(() => {
    const on = () => setK(calc());
    window.addEventListener('resize', on);
    window.addEventListener('orientationchange', on);
    return () => { window.removeEventListener('resize', on); window.removeEventListener('orientationchange', on); };
  });
  return k;
}
