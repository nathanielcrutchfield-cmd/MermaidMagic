// Dress Up: a dressing room. Left: the mermaid on a stand. Right: categories, colours and picture options.
import { useState } from 'react';
import { useGame } from '../store';
import { CATEGORIES, CATEGORY_IDS, type CategoryId, type Look, type Option, type Preview } from '../content/cosmetics';
import { isOwned, pickOption, tierIndex } from '../lib/game';
import { chime, say } from '../lib/sound';
import { confetti } from '../ui/effects';
import { useUI } from '../ui/uiStore';
import { Mermaid } from '../mermaid/Mermaid';
import { TwinMermaid } from '../mermaid/TwinMermaid';
import { twinName } from '../lib/twin';
import { useTown } from '../town/townStore';

/** Dress Up categories that the Boutique's pretend outfits also use. */
const WORN = ['hat', 'glasses', 'necklace', 'fins'] as const;
import { OUT, ol } from '../mermaid/style';
import { PetArt } from '../town/sealife';

/** Which part of her each option picture zooms in on (in her 200×330 drawing). */
const ZOOM: Record<Preview, string> = {
  full: '-20 -10 240 350', face: '34 84 132 98', head: '-4 -6 208 208', body: '58 168 84 64',
  tail: '30 200 140 110', neck: '64 166 72 52', fins: '68 236 64 64',
};
const RAINBOW = 'linear-gradient(#FFB3C7,#FFE4A8,#B8F2C2,#A8D4F5,#D3B8F5)';
const MAIN = CATEGORY_IDS.filter((k) => !(CATEGORIES[k] as { paired?: boolean }).paired);

/** Nate's painted dressing room (mirror and pearl stand); she floats above the stand. */
function Room() {
  return <img className="drRoom" src={`${import.meta.env.BASE_URL}scenes/dressup.webp`} alt="" draggable={false} />;
}

function OptionTile({ cat, o, look, sel, owned, twinLook }: { cat: CategoryId; o: Option; look: Look; sel: boolean; owned: boolean; twinLook?: Partial<Look> }) {
  const C = CATEGORIES[cat];
  let face: JSX.Element;
  if (C.type === 'color') face = <div className="sw" style={{ background: o.value === 'rainbow' ? RAINBOW : o.value }} />;
  else if (C.type === 'pet') face = o.value ? <svg className="petPic" viewBox="-60 -50 120 100"><PetArt kind={o.value} /></svg> : <span className="none">∅</span>;
  else face = <div className="optPic">{twinLook
    ? <Mermaid look={look} twin twinLook={{ ...twinLook, [cat]: o.id }} viewBox={ZOOM[(C as { preview?: Preview }).preview ?? 'full']} still />
    : <Mermaid look={{ ...look, [cat]: o.id }} viewBox={ZOOM[(C as { preview?: Preview }).preview ?? 'full']} still />}</div>;
  return (
    <>
      {face}
      {C.type !== 'color' && <div className="optLabel">{o.label}</div>}
      {!owned && <div className="lk">🔒 {o.cost}🐚</div>}
      {sel && <div className="tick">✓</div>}
    </>
  );
}

export function DressUp() {
  const [cat, setCat] = useState<CategoryId>('eyes');
  type Snap = { look: Look; twinLook: Partial<Look> };
  const [past, setPast] = useState<Snap[]>([]);
  const [future, setFuture] = useState<Snap[]>([]);
  const [who, setWho] = useState<'me' | 'twin'>('me');
  const twin = who === 'twin';
  const setUI = useUI((s) => s.set);
  const g = useGame();
  const wear = useTown((t) => t.wear);
  /** What she's actually wearing: a Boutique pretend item, otherwise her Dress Up choice. */
  const current = (k: CategoryId) => (!twin && (WORN as readonly string[]).includes(k) && wear[k as (typeof WORN)[number]]) || (twin ? g.twinLook[k] : g.look[k]);
  const C = CATEGORIES[cat];
  const pairId = (C as { pair?: CategoryId }).pair;

  const snap = (): Snap => ({ look: g.look, twinLook: g.twinLook });
  const pick = (k: CategoryId, o: Option) => {
    if (twin) {
      // Designing the twin is free.
      if (g.twinLook[k] === o.id) return;
      setPast((p) => [...p.slice(-30), snap()]); setFuture([]);
      g.apply((s) => ({ ...s, twinLook: { ...s.twinLook, [k]: o.id } }));
      chime(1);
      if (CATEGORIES[k].type !== 'color') say(o.label);
      return;
    }
    // Her Dress Up choice wins: take off any Boutique pretend item in the same spot.
    if ((WORN as readonly string[]).includes(k)) {
      const w = useTown.getState().wear;
      if (w[k as (typeof WORN)[number]]) useTown.setState({ wear: { ...w, [k]: undefined } });
    }
    const before = snap();
    const r = pickOption(g, k, o.id);
    if (r.kind === 'tooPoor') return say(`${o.label} costs ${o.cost} shells. You need ${r.missing} more. Do chores to earn shells!`);
    if (r.state.look[k] === before.look[k]) return;
    g.apply(() => r.state);
    setPast((p) => [...p.slice(-30), before]); setFuture([]);
    if (r.kind === 'bought') { chime(4); confetti(); say(`You unlocked ${o.label}!`); return; }
    chime(1);
    if (CATEGORIES[k].type !== 'color') say(o.label);
  };

  const undo = () => {
    const prev = past[past.length - 1];
    if (!prev) return;
    setFuture((f) => [snap(), ...f]); setPast((p) => p.slice(0, -1));
    g.apply((s) => ({ ...s, ...prev })); chime(1);
  };
  const redo = () => {
    const next = future[0];
    if (!next) return;
    setPast((p) => [...p, snap()]); setFuture((f) => f.slice(1));
    g.apply((s) => ({ ...s, ...next })); chime(1);
  };

  const grid = (k: CategoryId, className: string) => (
    <div className={className}>
      {(CATEGORIES[k].options as Option[]).map((o) => (
        <button key={o.id} className={`drOpt ${current(k) === o.id ? 'sel' : ''}`} onClick={() => pick(k, o)} aria-label={o.label}>
          <OptionTile cat={k} o={o} look={g.look} twinLook={twin ? g.twinLook : undefined} sel={current(k) === o.id} owned={twin || isOwned(g, k, o.id)} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="dressRoom">
      <div className={`drStage ${twin ? 'twinMode' : ''}`}>
        <Room />
        <div className="drMermaid"><div className="swimBob">{twin ? <TwinMermaid /> : <Mermaid look={g.look} tier={tierIndex(g.sparkle)} wear={wear} />}</div></div>
        <div className="drWho">
          <button className={!twin ? 'on' : ''} onClick={() => { setWho('me'); say('Dress up your mermaid!'); }}>🧜‍♀️ Me</button>
          <button className={twin ? 'on twin' : ''} onClick={() => { setWho('twin'); say('Design your evil twin!'); }}>😈 Twin</button>
        </div>
        {twin ? (
          <>
            <input className="nameIn drName" value={g.twinNameCustom} placeholder={twinName(g.mermaidName)} maxLength={14} aria-label="Twin name"
              onChange={(e) => g.apply((s) => ({ ...s, twinNameCustom: e.target.value.slice(0, 14) }))} />
            <button className="drReset" onClick={() => { setPast((p) => [...p, snap()]); g.apply((s) => ({ ...s, twinLook: {} })); say('She is your exact opposite again!'); }}>↺ Opposite</button>
          </>
        ) : (
          <input className="nameIn drName" value={g.mermaidName} maxLength={14} aria-label="Mermaid name"
            onChange={(e) => g.apply((s) => ({ ...s, mermaidName: e.target.value.slice(0, 14) }))} />
        )}
        <div className="drButtons">
          <button className="drDone" aria-label="Done" onClick={() => { chime(3); say('Looking fabulous!'); setUI({ tab: 'home' }); }}>✓</button>
          <button className="drRound" aria-label="Undo" disabled={!past.length} onClick={undo}>↶</button>
          <button className="drRound" aria-label="Redo" disabled={!future.length} onClick={redo}>↷</button>
        </div>
      </div>
      <div className={`drPanel ${pairId ? 'withColors' : ''}`}>
        <div className="drCats">
          {MAIN.map((k) => (
            <button key={k} className={`drCat ${k === cat ? 'on' : ''}`} onClick={() => { setCat(k); say(CATEGORIES[k].label); }} aria-label={CATEGORIES[k].label}>
              <span>{CATEGORIES[k].icon}</span>{CATEGORIES[k].label}
            </button>
          ))}
        </div>
        {pairId && grid(pairId, 'drColors')}
        {grid(cat, `drOpts ${C.type === 'color' ? 'colors' : ''}`)}
      </div>
    </div>
  );
}
