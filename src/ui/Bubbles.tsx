import { useMemo } from 'react';

/** Background bubbles drifting upward. */
export function Bubbles() {
  const bubbles = useMemo(
    () => Array.from({ length: 14 }, () => ({
      size: 8 + Math.random() * 26, left: Math.random() * 100,
      dur: 9 + Math.random() * 12, delay: -Math.random() * 20,
    })),
    [],
  );
  return (
    <div id="bubbles">
      {bubbles.map((b, i) => (
        <div key={i} className="bub" style={{ width: b.size, height: b.size, left: `${b.left}%`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />
      ))}
    </div>
  );
}
