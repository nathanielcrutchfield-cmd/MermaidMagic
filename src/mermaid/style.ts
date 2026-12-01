// Shared look for the soft chibi art style (design-refs/style-*.png): softer, thinner outlines.
export const OUT = '#4a2a45'; // warm dark plum outline (never pure black)

/** Spread onto any filled shape to give it the thick outline. */
export const ol = { stroke: OUT, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
export const olThin = { stroke: OUT, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Soft shadow and shine overlays work on any colour (even rainbow). */
export const SHADE = { fill: '#2a0f3a', opacity: 0.13 } as const;
export const SHINE = { fill: 'none', stroke: '#fff', strokeOpacity: 0.55, strokeLinecap: 'round' } as const;

/** Mirror a shape onto the other side of the body (centre line x=100). */
export const MIRROR = 'translate(200 0) scale(-1 1)';
