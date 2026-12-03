import { useId } from 'react';
import { edgeOf, skinEdge, tone } from './tone';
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
const T = (k: number | string) => `translate(100 150) scale(${k}) translate(-100 -150)`;
const SIZE: Record<string, { head: string; body: string; shift: string }> = {
  kid: { head: T(1.3), body: T(0.68), shift: 'translate(0 30)' },
  baby: { head: T(1.36), body: T(0.5), shift: 'translate(0 42)' },
  grownup: { head: T(1.14), body: T('0.84 0.95'), shift: 'translate(0 12)' },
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
  // Soft painted shading: each colour fades lighter on top and deeper underneath.
  const grad = (id: string, c: string, y1: number, y2: number) =>
    c === 'rainbow' ? null : (
      <linearGradient id={`${id}${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1={y1} x2="0" y2={y2}>
        <stop offset="0" stopColor={tone(c, 0.32)} />
        <stop offset=".45" stopColor={c} />
        <stop offset="1" stopColor={tone(c, -0.18)} />
      </linearGradient>
    );
  const shaded = (id: string, c: string) => (c === 'rainbow' ? fillFor(c, uid) : `url(#${id}${uid})`);
  const hair = shaded('hg', r.hair), tail = shaded('tg', r.tail);
  const top = shaded('pg', r.topColor);
  const edges = {
    ['--hair-edge' as string]: edgeOf(r.hair), ['--tail-edge' as string]: edgeOf(r.tail),
    ['--top-edge' as string]: edgeOf(r.topColor), ['--skin-edge' as string]: skinEdge(r.skin),
  } as React.CSSProperties;
  const hairSheen = tier >= 2 && r.hairStyle !== 1 ? `url(#sh${uid})` : undefined;

  const sz = SIZE[r.size] ?? SIZE.kid;
  // What she has on: Dress Up choices, with any pretend town outfit on top.
  const worn = { hat: (!twin && wear?.hat) || r.hat, glasses: (!twin && wear?.glasses) || r.glasses, necklace: (!twin && wear?.necklace) || r.necklace, fins: (!twin && wear?.fins) || r.fins };

  return (
    <svg className="mm" viewBox={viewBox ?? '0 0 200 330'} aria-hidden="true">
      <Defs uid={uid} />
      <defs>
        {grad('hg', r.hair, 20, 240)}
        {grad('tg', r.tail, 190, 330)}
        {grad('pg', r.topColor, 150, 210)}
        <radialGradient id={`sk${uid}`} cx=".45" cy=".4" r=".65"><stop offset="0" stopColor={tone(r.skin, 0.12)} /><stop offset="1" stopColor={r.skin} /></radialGradient>
      </defs>
      <g className={still ? '' : 'float'} style={edges}>
       <g transform={sz.shift}>
        {twin && <Wisps />}
        <g transform={sz.head} className="hairLayer"><HairBack style={r.hairStyle} fill={hair} /></g>
        <g transform={sz.body}>
          <g className={`tailLayer ${still ? '' : 'tailSwish'}`}>
            <Tail style={r.tailStyle} fill={tail} uid={uid} shimmer={tier >= 1} />
            {worn.fins && <g transform="translate(100 277) scale(1.2)"><TailBling kind={worn.fins} /></g>}
          </g>
          <g className="skinLayer"><Torso skin={r.skin} /></g>
          <g className={r.top === 'shells' ? 'tailLayer' : 'topLayer'}><Top kind={r.top} color={top} tail={tail} /></g>
          <Sash />
          <Worn wear={worn} slots={['necklace']} />
        </g>
        <g transform={sz.head}>
          <g className="skinLayer"><Head skin={`url(#sk${uid})`} /></g>
          {beard && <path d="M44 112 C46 150 70 164 100 164 C130 164 154 150 156 112 C146 132 128 140 116 138 C108 134 92 134 84 138 C72 140 54 132 44 112 Z" fill={hair} stroke="#4a2a45" strokeWidth="3" strokeLinejoin="round" />}
          <Face style={r.eyes} color={r.eye} skin={r.skin} twin={r.twinEyes} sleeping={sleeping} brows={r.brows} cheeks={r.cheeks} mouth={r.mouth} lip={r.lip} />
          <g className="hairLayer"><HairFront style={r.hairStyle} fill={hair} sheen={hairSheen} /></g>
          <Accessory index={r.acc} twin={r.twinCrown} />
          <Worn wear={worn} slots={['glasses', 'hat']} />
        </g>
        <Pet emoji={r.pet} />
        {!twin && <Twinkles tier={tier} />}
        {sleeping && <Zzz />}
       </g>
      </g>
    </svg>
  );
}
