/** Shared gradients: rainbow, the moving sheen (Shimmer tier), and tail scales. */
export function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`rb${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFB3C7" />
        <stop offset=".25" stopColor="#FFE4A8" />
        <stop offset=".5" stopColor="#B8F2C2" />
        <stop offset=".75" stopColor="#A8D4F5" />
        <stop offset="1" stopColor="#D3B8F5" />
      </linearGradient>
      <linearGradient id={`sh${uid}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset=".3" stopColor="#fff" stopOpacity="0" />
        <stop offset=".5" stopColor="#fff" stopOpacity=".8" />
        <stop offset=".7" stopColor="#fff" stopOpacity="0" />
        <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="2.4s" repeatCount="indefinite" />
      </linearGradient>
      <pattern id={`sc${uid}`} width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 10 A6 6 0 0 1 12 10" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.4" />
      </pattern>
    </defs>
  );
}
