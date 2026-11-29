import { useMemo } from 'react';

/** Bubbles drifting up inside a scene (logical coordinates). */
export function SceneBubbles({ w, h, n = 12 }: { w: number; h: number; n?: number }) {
  const bubbles = useMemo(() => Array.from({ length: n }, () => ({ x: Math.random() * w, s: 10 + Math.random() * 26, d: 8 + Math.random() * 10, delay: -Math.random() * 18 })), [w, n]);
  return (
    <div className="sceneBubbles" style={{ width: w, height: h }}>
      {bubbles.map((b, i) => <div key={i} className="bub" style={{ left: b.x, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `${b.delay}s` }} />)}
    </div>
  );
}

/** Colourful balls bursting out of the ball pit. */
export function Splash({ x, y }: { x: number; y: number }) {
  const parts = useMemo(() => Array.from({ length: 12 }, (_, i) => ({ dx: (Math.random() - 0.5) * 300, dy: -120 - Math.random() * 220, c: ['#ff6b6b', '#5aa9ff', '#ffd84d', '#9be87a', '#ff8fc0', '#b48cff'][i % 6] })), []);
  return (
    <div className="splash" style={{ left: x, top: y }}>
      {parts.map((p, i) => <span key={i} style={{ background: p.c, ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px` }} />)}
    </div>
  );
}

const FX = { notes: ['🎵', '🎶', '🎵', '✨'], bubbles: ['🫧', '🫧', '🫧', '✨'], sparkle: ['✨', '⭐', '💖', '✨'], hearts: ['💖', '💕', '💗', '✨'] };
export type FxKind = keyof typeof FX;

/** Little burst of notes / bubbles / sparkles when you tap a toy or try on a look. */
export function FxBurst({ x, y, kind }: { x: number; y: number; kind: keyof typeof FX }) {
  const parts = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ dx: (Math.random() - 0.5) * 220, dy: -100 - Math.random() * 160, e: FX[kind][i % 4], d: Math.random() * 0.2 })), [kind]);
  return (
    <div className="fxBurst" style={{ left: x, top: y }}>
      {parts.map((p, i) => <span key={i} style={{ ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px`, animationDelay: `${p.d}s` }}>{p.e}</span>)}
    </div>
  );
}
