import { useId } from 'react';
import type { Look } from '../content/cosmetics';
import { resolveLook } from '../lib/twin';
import { fillFor } from './geometry';
import { Defs } from './parts/Defs';
import { HairBack, HairFront } from './parts/Hair';
import { Tail, Sash } from './parts/Tail';
import { Torso, Head } from './parts/Body';
import { Top } from './parts/Top';
import { TailBling } from './parts/Bling';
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
  /** Parts the child chose for her twin (twin only). */
  twinLook?: Partial<Look>;
  /** Family looks: short hair and a beard (not offered in Dress Up). */
  shortHair?: boolean;
  beard?: boolean;
  /** Mouth open (eating). */
  chomp?: boolean;
  /** Zoom in on part of her (Dress Up option pictures). */
  viewBox?: string;
};

/** Body sizes: the head and the body scale separately around the neck (100,150). */
const SIZE: Record<string, { head: string; body: string }> = {
  kid: { head: 'translate(100 150) scale(1.14) translate(-100 -150)', body: 'translate(100 150) scale(0.8) translate(-100 -150)' },
  baby: { head: 'translate(100 150) scale(1.2) translate(-100 -150)', body: 'translate(100 150) scale(0.56) translate(-100 -150)' },
  grownup: { head: 'translate(100 150) scale(1) translate(-100 -150)', body: 'translate(100 150) scale(0.96 1.12) translate(-100 -150)' },
};

/** Where each outfit piece sits on her (centre x, centre y, size) in the 200×330 drawing. */
const WEAR_AT = { necklace: [100, 170, 64], glasses: [100, 108, 120], hat: [100, 32, 130] } as const;

function Worn({ wear, slots }: { wear: NonNullable<Props['wear']>; slots: (keyof typeof WEAR_AT)[] }) {
  return (
    <>
      {slots.map((slot) => {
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
export function Mermaid({ look, twin = false, tier = 0, sleeping = false, still = false, wear, viewBox, twinLook, chomp = false, shortHair = false, beard = false }: Props) {
  const uid = useId().replace(/:/g, '');
  const r = resolveLook(look, twin, twinLook);
  if (chomp) r.mouth = 'o';
  if (shortHair) r.hairStyle = 8;
  const hair = fillFor(r.hair, uid), tail = fillFor(r.tail, uid);
  const hairSheen = tier >= 2 && r.hairStyle !== 1 ? `url(#sh${uid})` : undefined;

  const sz = SIZE[r.size] ?? SIZE.kid;
  // What she has on: Dress Up choices, with any pretend town outfit on top.
  const worn = { hat: (!twin && wear?.hat) || r.hat, glasses: (!twin && wear?.glasses) || r.glasses, necklace: (!twin && wear?.necklace) || r.necklace, fins: (!twin && wear?.fins) || r.fins };

  return (
    <svg className="mm" viewBox={viewBox ?? '0 0 200 330'} aria-hidden="true">
      <Defs uid={uid} />
      <g className={still ? '' : 'float'}>
        {twin && <Wisps />}
        <g transform={sz.head}><HairBack style={r.hairStyle} fill={hair} /></g>
        <g transform={sz.body}>
          <g className={still ? '' : 'tailSwish'}>
            <Tail style={r.tailStyle} fill={tail} uid={uid} shimmer={tier >= 1} />
            {worn.fins && <g transform="translate(100 277) scale(1.2)"><TailBling kind={worn.fins} /></g>}
          </g>
          <Torso skin={r.skin} />
          <Top kind={r.top} color={r.topColor} tail={tail} />
          <Sash />
          <Worn wear={worn} slots={['necklace']} />
        </g>
        <g transform={sz.head}>
          <Head skin={r.skin} />
          {beard && <path d="M44 112 C46 150 70 164 100 164 C130 164 154 150 156 112 C146 132 128 140 116 138 C108 134 92 134 84 138 C72 140 54 132 44 112 Z" fill={hair} stroke="#4a2a45" strokeWidth="3" strokeLinejoin="round" />}
          <Face style={r.eyes} color={r.eye} skin={r.skin} twin={twin} sleeping={sleeping} brows={r.brows} cheeks={r.cheeks} mouth={r.mouth} lip={r.lip} />
          <HairFront style={r.hairStyle} fill={hair} sheen={hairSheen} />
          <Accessory index={r.acc} twin={r.twinCrown} />
          <Worn wear={worn} slots={['glasses', 'hat']} />
        </g>
        <Pet emoji={r.pet} />
        {!twin && <Twinkles tier={tier} />}
        {sleeping && <Zzz />}
      </g>
    </svg>
  );
}
