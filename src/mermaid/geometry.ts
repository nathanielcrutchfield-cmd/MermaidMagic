/** Five-point star path, used for sparkles and the starfish. */
export function star(cx: number, cy: number, R: number, r: number): string {
  let p = '';
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2, q = i % 2 ? r : R;
    p += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1);
  }
  return p + 'Z';
}

/** Turn a colour into an SVG fill, swapping "rainbow" for the gradient. */
export const fillFor = (color: string, uid: string) => (color === 'rainbow' ? `url(#rb${uid})` : color);
