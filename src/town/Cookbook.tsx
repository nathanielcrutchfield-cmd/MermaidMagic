// The cookbook: picture recipes with words underneath, for reading practice.
import type { PlaceDef } from '../content/places/types';
import { cookbook, type Food, type Recipe, type Via } from '../lib/cookbook';
import { ItemArt, ITEM_NAMES } from './items';
import { OUT } from '../mermaid/style';
import { say } from '../lib/sound';

const o = { stroke: OUT, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Little pictures of the machines. */
function ViaIcon({ via }: { via: Via }) {
  switch (via) {
    case 'oven': return <><rect x="14" y="14" width="72" height="72" rx="12" fill="#ff9e8a" {...o} /><rect x="24" y="36" width="52" height="40" rx="8" fill="#5b3a52" {...o} /><circle cx="30" cy="24" r="4" fill="#fff" /><circle cx="44" cy="24" r="4" fill="#fff" /><path d="M36 56 c6 -10 10 -2 14 -10 c4 8 8 0 12 10" fill="none" stroke="#ffb84d" strokeWidth="4" /></>;
    case 'coffee': return <><rect x="18" y="14" width="64" height="26" rx="8" fill="#8fc8ff" {...o} /><rect x="22" y="38" width="14" height="44" rx="4" fill="#6fb2f0" {...o} /><rect x="64" y="38" width="14" height="44" rx="4" fill="#6fb2f0" {...o} /><path d="M40 60 h20 l-2 20 h-16 z" fill="#fff" {...o} /></>;
    case 'blender': return <><path d="M30 20 L70 20 L64 66 L36 66 Z" fill="#e8f8ff" {...o} /><rect x="28" y="66" width="44" height="18" rx="6" fill="#ff8fc0" {...o} /><path d="M40 40 l20 10 M60 40 l-20 10" stroke={OUT} strokeWidth="3" /></>;
    case 'stove': return <><ellipse cx="50" cy="56" rx="34" ry="12" fill="#5b5b6e" {...o} /><path d="M16 54 L4 48" stroke={OUT} strokeWidth="8" strokeLinecap="round" /><path d="M36 76 c4 -6 8 0 10 -6 c2 6 6 0 10 6" fill="none" stroke="#ff8a3d" strokeWidth="4" /></>;
    case 'griddle': return <><rect x="12" y="46" width="76" height="14" rx="4" fill="#4a4a5a" {...o} /><path d="M30 74 c4 -6 8 0 10 -6 c2 6 6 0 10 6" fill="none" stroke="#ff8a3d" strokeWidth="4" /></>;
    case 'toaster': return <><rect x="20" y="34" width="60" height="44" rx="14" fill="#cfd8e3" {...o} /><path d="M34 34 v-12 h12 v12 M54 34 v-12 h12 v12" fill="#e9c48a" {...o} /></>;
    case 'juicer': return <><rect x="26" y="40" width="48" height="44" rx="10" fill="#ffa53b" {...o} /><path d="M28 40 C28 16 72 16 72 40 Z" fill="#e8f8ff" {...o} /><circle cx="50" cy="28" r="8" fill="#ffb84d" stroke={OUT} strokeWidth="2" /></>;
    default: return <ItemArtInner kind={via} />;
  }
}
const ItemArtInner = ({ kind }: { kind: string }) => <foreignObject x="0" y="0" width="100" height="100"><ItemArt kind={kind} /></foreignObject>;

const VIA_WORD: Record<Via, string> = { bowl: 'bowl', plate: 'plate', oven: 'oven', griddle: 'griddle', stove: 'pan', toaster: 'toaster', juicer: 'juicer', coffee: 'coffee machine', blender: 'smoothie maker' };
const word = (f: Food) => (f.kind === 'smoothie' && f.contents ? 'smoothie' : (ITEM_NAMES[f.kind] ?? f.kind).replace(/^(A|An) /, '').toLowerCase());

function Card({ r, onFind }: { r: Recipe; onFind?: (kind: string) => void }) {
  const sentence = `${r.inputs.map(word).join(' plus ')}${r.via.length ? `, in the ${r.via.map((v) => VIA_WORD[v]).join(' then the ')},` : ''} makes ${word(r.out)}!`;
  return (
    <button className="recipe" onClick={() => say(sentence[0].toUpperCase() + sentence.slice(1))}>
      {r.inputs.map((f, i) => (
        <span key={i} className="rStep">
          {i > 0 && <b className="rSign">+</b>}
          <span className="rFood rFind" role="button" aria-label={`Where is the ${word(f)}?`}
            onClick={(e) => { if (!onFind) return; e.stopPropagation(); onFind(f.kind); }}>
            <ItemArt kind={f.kind} contents={f.contents} /><span>{word(f)}</span>{onFind && <i className="rPin">🔍</i>}
          </span>
        </span>
      ))}
      {r.via.map((v) => (
        <span key={v} className="rStep">
          <b className="rSign">→</b>
          <span className="rFood rVia">{v === 'bowl' || v === 'plate' ? <ItemArt kind={v} /> : <svg viewBox="0 0 100 100"><ViaIcon via={v} /></svg>}<span>{VIA_WORD[v]}</span></span>
        </span>
      ))}
      <b className="rSign">=</b>
      <span className="rFood rOut"><ItemArt kind={r.out.kind} contents={r.out.contents} /><span>{word(r.out)}</span></span>
    </button>
  );
}

export function Cookbook({ place, onClose, onFind }: { place: PlaceDef; onClose: () => void; onFind?: (kind: string) => void }) {
  const recipes = cookbook(place);
  return (
    <div className="cookbookBack" onClick={onClose}>
      <div className="cookbook" onClick={(e) => e.stopPropagation()}>
        <div className="cbHead">
          <h2>📖 {place.name} Cookbook</h2>
          <button className="cbClose" onClick={onClose} aria-label="Close the cookbook">✕</button>
        </div>
        <p className="cbHint">Tap a recipe to read it. Tap 🔍 on a food to see where it is!</p>
        <div className="cbList">{recipes.map((r, i) => <Card key={i} r={r} onFind={onFind} />)}</div>
      </div>
    </div>
  );
}

export const hasCookbook = (place: PlaceDef) => cookbook(place).length > 0;
