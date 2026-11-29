import { useId } from 'react';
import type { Look } from '../content/cosmetics';
import { resolveLook } from '../lib/twin';
import { fillFor } from './geometry';
import { Defs } from './parts/Defs';
import { HairBack, HairFront } from './parts/Hair';
import { Tail, Sash } from './parts/Tail';
import { Torso, ShellTop, Head } from './parts/Body';
import { Face } from './parts/Face';
import { Accessory, Pet, Twinkles, Wisps, Zzz } from './parts/Extras';
import { wearArt } from '../town/items';

type Props = {
  look: Look;
  /** Draw the evil twin instead (worked out from the same look). */
  twin?: boolean;
  /** Sparkle tier index: 0 Pastel, 1 Shimmer, 2 Glitter, 3 Super Glitter. */
  tier?: number;
  sleeping?: boolean;
  /** Turn off the gentle floating motion. */
  still?: boolean;
  /** Pretend outfit pieces from the Boutique (hat, glasses, necklace, fins). */
  wear?: Partial<Record<'hat' | 'glasses' | 'necklace' | 'fins', string>>;
};

/** Where each outfit piece sits on her (centre x, centre y, size) in the 200×330 drawing. */
const WEAR_AT = { fins: [100, 306, 110], necklace: [100, 170, 64], glasses: [100, 106, 100], hat: [100, 32, 130] } as const;

function Worn({ wear }: { wear: NonNullable<Props['wear']> }) {
  return (
    <>
      {(Object.keys(WEAR_AT) as (keyof typeof WEAR_AT)[]).map((slot) => {
        const kind = wear[slot];
        const Draw = kind ? wearArt(kind) : undefined;
        if (!Draw) return null;
        const [cx, cy, size] = WEAR_AT[slot];
        return <svg key={slot} x={cx - size / 2} y={cy - size / 2} width={size} height={size} viewBox="0 0 100 100" overflow="visible"><Draw /></svg>;
      })}
    </>
  );
}

/** The mermaid, drawn in layers from back to front. */
export function Mermaid({ look, twin = false, tier = 0, sleeping = false, still = false, wear }: Props) {
  const uid = useId().replace(/:/g, '');
  const r = resolveLook(look, twin);
  const hair = fillFor(r.hair, uid), tail = fillFor(r.tail, uid);
  const hairSheen = tier >= 2 && r.hairStyle !== 1 ? `url(#sh${uid})` : undefined;

  return (
    <svg className="mm" viewBox="0 0 200 330" aria-hidden="true">
      <Defs uid={uid} />
      <g className={still ? '' : 'float'}>
        {twin && <Wisps />}
        <HairBack style={r.hairStyle} fill={hair} />
        <g className={still ? '' : 'tailSwish'}><Tail style={r.tailStyle} fill={tail} uid={uid} shimmer={tier >= 1} /></g>
        <Torso skin={r.skin} />
        <Sash />
        <ShellTop fill={tail} />
        <Head skin={r.skin} />
        <Face style={r.eyes} color={r.eye} skin={r.skin} twin={twin} sleeping={sleeping} />
        <HairFront style={r.hairStyle} fill={hair} sheen={hairSheen} />
        <Accessory index={r.acc} twin={twin} />
        {wear && !twin && <Worn wear={wear} />}
        <Pet emoji={r.pet} />
        {!twin && <Twinkles tier={tier} />}
        {sleeping && <Zzz />}
      </g>
    </svg>
  );
}
