// Lighten / darken any colour the mermaid uses (#hex or hsl(...) from the twin).
function toHsl(c: string): [number, number, number] | null {
  const m = c.match(/^hsl\((\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)%,\s*(\d+(?:\.\d+)?)%\)$/);
  if (m) return [+m[1], +m[2] / 100, +m[3] / 100];
  const h = c.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const hu = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  return [hu, s, l];
}

/** k > 0 lightens toward white, k < 0 darkens (and adds a little colour), e.g. 0.25 or -0.4. */
export function tone(c: string, k: number): string {
  const v = toHsl(c);
  if (!v) return c;
  const [h, s, l] = v;
  const L = k >= 0 ? l + (1 - l) * k : l * (1 + k);
  const S = k >= 0 ? s : Math.min(1, s + 0.15);
  return `hsl(${Math.round(h)},${Math.round(S * 100)}%,${Math.round(Math.max(0, Math.min(1, L)) * 100)}%)`;
}

/** Outline colour for a part: a deep shade of its own colour (like Nate's paintings). */
export const edgeOf = (c: string) => (toHsl(c) ? tone(c, -0.62) : '#4a2a45');

/** Skin outline: a soft warm brown version of the skin (never bright orange). */
export function skinEdge(c: string): string {
  const v = toHsl(c);
  if (!v) return '#8a5a5a';
  const [h, s, l] = v;
  return `hsl(${Math.round(h)},${Math.round(Math.min(s, 0.45) * 60)}%,${Math.round(l * 50)}%)`;
}
