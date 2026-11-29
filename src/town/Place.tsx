// One play place: everything can be dragged, combined, cooked, eaten, sat on…
import { useEffect, useRef, useState } from 'react';
import { useGame } from '../store';
import { tierIndex } from '../lib/game';
import * as T from '../lib/town';
import type { PlaceDef } from '../content/places/types';
import { chime, say } from '../lib/sound';
import { Mermaid } from '../mermaid/Mermaid';
import { ItemArt, ITEM_NAMES } from './items';
import { SCENE_ART } from './scenes';
import { FxBurst, SceneBubbles, Splash } from './Ambient';
import { applyEffect, changes, keepLook, tryOnCost } from '../lib/salon';
import { CATEGORIES, findOption, type CategoryId, type Look } from '../content/cosmetics';
import { isOwned } from '../lib/game';
import type { Toy } from '../content/places/types';
import { useStageScale } from './useStageScale';

const W = 1600, H = 900, ITEM = 96;
const HAND = { x: 120, y: 165 }; // where held things sit, inside the mermaid's 160×264 box

/** Scenes stay as you left them while the app is open. */
const memory = new Map<string, T.SceneState>();

type Drag = { id: string; dx: number; dy: number; x: number; y: number; sx: number; sy: number; moved: boolean; lean: number };

const SOUND = { pop: 1, grab: 1, trash: 2, magic: 3 } as const;

export function Place({ place, onExit }: { place: PlaceDef; onExit: () => void }) {
  const art = SCENE_ART[place.id];
  const rules = place.rules;
  const k = useStageScale(W, H);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scene, setSceneRaw] = useState<T.SceneState>(() => memory.get(place.id) ?? T.initialScene(rules));
  const sceneRef = useRef(scene);
  const setScene = (s: T.SceneState) => { sceneRef.current = s; memory.set(place.id, s); setSceneRaw(s); };
  const [drag, setDrag] = useState<Drag | null>(null);
  const [cooking, setCooking] = useState<string[]>([]);
  const [bubble, setBubble] = useState<string | null>(null);
  const [talking, setTalking] = useState(false);
  const [anim, setAnim] = useState<'' | 'slide' | 'hop'>('');
  const mermaidRef = useRef<HTMLDivElement>(null);
  const [splash, setSplash] = useState(0);
  const [hop, setHop] = useState<string | null>(null);
  const realLook = useGame((s) => s.look);
  const [preview, setPreview] = useState<Look | null>(null);
  const look = preview ?? realLook;
  const [fx, setFx] = useState<{ n: number; x: number; y: number; kind: 'notes' | 'bubbles' | 'sparkle' } | null>(null);
  const sparkle = useGame((s) => s.sparkle);
  const lineRef = useRef(0);

  useEffect(() => { say(place.welcome); }, [place.welcome]);

  // The character chats on their own now and then (speech bubble only).
  useEffect(() => {
    const t = setInterval(() => talk(false), 15000);
    return () => clearInterval(t);
  });

  function talk(voice: boolean) {
    const line = place.npc.lines[lineRef.current++ % place.npc.lines.length];
    setBubble(line); setTalking(true);
    if (voice) say(line);
    setTimeout(() => { setTalking(false); setBubble(null); }, 3200);
  }

  const toStage = (e: React.PointerEvent) => {
    const r = stageRef.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };

  const pos = (id: string) => (id === 'mermaid' ? scene.mermaid : scene.items.find((i) => i.id === id)!);

  function start(id: string, e: React.PointerEvent) {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const p = toStage(e);
    let at: T.Pt = pos(id);
    if (id !== 'mermaid' && scene.mermaid.holding === id) at = { x: scene.mermaid.x - 80 + HAND.x, y: scene.mermaid.y - 132 + HAND.y };
    setDrag({ id, dx: p.x - at.x, dy: p.y - at.y, x: at.x, y: at.y, sx: p.x, sy: p.y, moved: false, lean: 0 });
  }

  function move(e: React.PointerEvent) {
    if (!drag) return;
    const p = toStage(e);
    const moved = drag.moved || Math.hypot(p.x - drag.sx, p.y - drag.sy) > 8;
    const x = clamp(p.x - drag.dx, 40, W - 40), y = clamp(p.y - drag.dy, 40, H - 30);
    // Lean into the direction she's swimming (smoothed).
    const lean = drag.lean * 0.7 + clamp((x - drag.x) * 1.2, -22, 22) * 0.3;
    setDrag({ ...drag, x, y, moved, lean });
  }

  function end() {
    if (!drag) return;
    const d = drag;
    setDrag(null);
    if (!d.moved) return tap(d.id);
    if (d.id === 'mermaid') return dropMermaid({ x: d.x, y: d.y });
    const r = T.dropItem(sceneRef.current, rules, d.id, { x: d.x, y: d.y });
    setScene(r.state);
    if (r.sound) chime(SOUND[r.sound]);
    if (r.effect) {
      const next = applyEffect(look, r.effect);
      setPreview(next);
      setFx({ n: Date.now(), x: sceneRef.current.mermaid.x, y: sceneRef.current.mermaid.y - 60, kind: 'sparkle' });
      const cat = (r.effect.set?.cat ?? r.effect.toggle?.cat ?? r.effect.cycle?.cat) as CategoryId;
      const g = useGame.getState();
      const opt = findOption(cat, next[cat]).option;
      say(isOwned(g, cat, opt.id) ? (r.say ?? '') : `${r.say ?? ''} To keep it, you need ${opt.cost} shells.`);
    } else if (r.say) say(r.say);
    if (r.cook) {
      const c = r.cook;
      setCooking((l) => [...l, c.itemId]);
      setTimeout(() => {
        setCooking((l) => l.filter((x) => x !== c.itemId));
        const before = sceneRef.current.items.find((i) => i.id === c.itemId);
        const after = T.finishCook(sceneRef.current, c.itemId, c.makes);
        setScene(after);
        if (before?.station) { chime(4); if (c.say) say(c.say); }
      }, c.time);
    }
  }

  function dropMermaid(p: T.Pt) {
    const r = T.dropMermaid(sceneRef.current, rules, p);
    const z = r.zone;
    if (z?.kind === 'slide' && z.path && mermaidRef.current) {
      // Ride smoothly along the curve of the chute.
      const frames = z.path.map((pt) => ({ left: `${pt.x - T.MERMAID_SIZE.w / 2}px`, top: `${pt.y - T.MERMAID_SIZE.h / 2}px` }));
      setAnim('slide');
      setScene(r.state);
      mermaidRef.current.animate(frames, { duration: 1700, easing: 'cubic-bezier(.4,0,.6,1)' });
      setTimeout(() => setAnim(''), 1700);
      chime(3); say('Wheeee!');
      return;
    }
    setScene(r.state);
    if (z?.kind === 'pit') { setSplash((n) => n + 1); chime(3); say('Splash!'); }
    else if (z?.kind === 'trampoline') say('Boing! Boing!');
    else if (z?.kind === 'seat') say('Ahh, comfy!');
    else if (z?.kind === 'wall') say('Climbing up high!');
  }

  function tap(id: string) {
    if (id === 'mermaid' || id === scene.mermaid.holding) {
      const held = scene.items.find((i) => i.id === scene.mermaid.holding);
      const r = T.eatHeld(scene, rules);
      if (r.ate) { setScene(r.state); chime(2); say(held?.kind.startsWith('cup') || held?.kind.includes('latte') || held?.kind === 'coffee' ? 'Slurp! Yummy!' : 'Nom nom! Yummy!'); return; }
      setAnim('hop'); setTimeout(() => setAnim(''), 600);
      return say(held ? `I have ${ITEM_NAMES[held.kind] ?? 'something'}!` : 'Hi!');
    }
    const item = scene.items.find((i) => i.id === id);
    if (item) { setHop(id); setTimeout(() => setHop(null), 500); say(ITEM_NAMES[item.kind] ?? ''); }
  }

  function dispense(d: T.Dispenser) {
    const s = T.spawn(sceneRef.current, rules, d.id);
    if (s === sceneRef.current) return say('That is enough for now!');
    setScene(s); chime(1); if (d.say) say(d.say);
  }

  function playToy(t: Toy) {
    chime(2); say(t.say);
    setFx({ n: Date.now(), x: t.x + t.w / 2, y: t.y + t.h / 3, kind: t.fx });
  }

  const tried = preview ? changes(realLook, preview) : [];
  const cost = preview ? tryOnCost(useGame.getState(), preview) : 0;
  function keep() {
    if (!preview) return;
    const r = keepLook(useGame.getState(), preview);
    useGame.getState().apply(() => r.state);
    if (r.tooPricey.length) {
      const m = r.tooPricey[0];
      setPreview(null);
      say(`You need ${m.missing} more shells for the ${CATEGORIES[m.cat].label.toLowerCase()}. Do chores to earn shells!`);
    } else {
      setPreview(null); chime(4); say('Love it! It is your new look!');
    }
    setFx({ n: Date.now(), x: sceneRef.current.mermaid.x, y: sceneRef.current.mermaid.y - 60, kind: 'sparkle' });
  }

  const mz = rules.zones.find((z) => z.id === scene.mermaid.zone);
  const mermaidAt = drag?.id === 'mermaid' ? drag : scene.mermaid;
  const pit = rules.zones.find((z) => z.kind === 'pit');

  return (
    <div className="townRoot" style={{ background: art.bg }} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
      <div className="scroller">
        <div style={{ width: W * k, height: H * k, position: 'relative' }}>
          <div className="tstage" ref={stageRef} style={{ width: W, height: H, transform: `scale(${k})` }}>
            <div className="layer"><art.Back /></div>
            <button className="npcBtn" style={{ left: place.npc.x, top: place.npc.y, width: place.npc.w, height: place.npc.h }} onClick={() => talk(true)} aria-label={place.npc.name}>
              <art.Npc talking={talking} />
            </button>
            {art.Front && <div className="layer"><art.Front /></div>}
            {rules.dispensers.map((d) => <button key={d.id} className="hit" style={{ left: d.x, top: d.y, width: d.w, height: d.h }} onClick={() => dispense(d)} aria-label={d.say} />)}
            {(place.toys ?? []).map((t) => <button key={t.id} className="hit" style={{ left: t.x, top: t.y, width: t.w, height: t.h }} onClick={() => playToy(t)} aria-label={t.say} />)}
            {art.mirror && (
              <div className="mirror" style={{ left: art.mirror.x, top: art.mirror.y, width: art.mirror.w, height: art.mirror.h }}>
                <div className="mirrorMe"><div className="swimBob"><Mermaid look={look} tier={tierIndex(sparkle)} /></div></div>
              </div>
            )}
            {pit && <button className="hit" style={{ left: pit.x, top: pit.y + 220, width: pit.w, height: pit.h - 220, zIndex: 5001 }} onClick={() => { setSplash((n) => n + 1); chime(2); say('Splash!'); }} aria-label="Ball pit" />}
            {cooking.some((id) => scene.items.find((i) => i.id === id)?.station === 'oven') && <div className="ovenGlow" />}
            <SceneBubbles w={W} h={H} />

            {scene.items.filter((i) => i.id !== scene.mermaid.holding || drag?.id === i.id).map((i) => {
              const dragging = drag?.id === i.id;
              const x = dragging ? drag.x : i.x, y = dragging ? drag.y : i.y;
              return (
                <div key={i.id} className={`ent item ${dragging ? 'dragging' : 'settle'} ${cooking.includes(i.id) ? 'cooking' : ''} ${hop === i.id ? 'hop' : ''}`}
                  style={{ left: x - ITEM / 2, top: y - ITEM / 2, width: ITEM, height: ITEM, zIndex: dragging ? 4900 : 1000 + Math.round(y) }}
                  data-kind={i.kind} onPointerDown={(e) => start(i.id, e)}>
                  <ItemArt kind={i.kind} />
                </div>
              );
            })}

            <div className="floorShadow" style={{ left: mermaidAt.x - 60, top: rules.floorY - 14, zIndex: 999, transform: `scale(${clamp(1 - (rules.floorY - mermaidAt.y - 132) / 600, 0.35, 1)})`, transition: drag?.id === 'mermaid' ? 'none' : undefined }} />
            <div ref={mermaidRef} className={`ent mermaidEnt ${drag?.id === 'mermaid' ? 'dragging' : 'glide'} ${anim} ${mz?.kind === 'trampoline' && !drag ? 'bouncing' : ''}`}
              style={{ left: mermaidAt.x - T.MERMAID_SIZE.w / 2, top: mermaidAt.y - T.MERMAID_SIZE.h / 2, width: T.MERMAID_SIZE.w, height: T.MERMAID_SIZE.h, zIndex: drag?.id === 'mermaid' ? 4900 : 1000 + Math.round(mermaidAt.y) }}
              onPointerDown={(e) => start('mermaid', e)}>
              <div className="mmInner" style={{ transform: `rotate(${drag?.id === 'mermaid' ? drag.lean : 0}deg)` }}>
                <div className={drag?.id === 'mermaid' ? '' : 'swimBob'}><Mermaid look={look} tier={tierIndex(sparkle)} still={drag?.id === 'mermaid'} /></div>
              </div>
              <div className="breath" aria-hidden="true"><span /><span /><span /></div>
              {scene.mermaid.holding && drag?.id !== scene.mermaid.holding && (() => {
                const held = scene.items.find((i) => i.id === scene.mermaid.holding);
                return held && <div className="held" style={{ left: HAND.x - 36, top: HAND.y - 36 }} onPointerDown={(e) => start(held.id, e)}><ItemArt kind={held.kind} /></div>;
              })()}
            </div>

            {art.Over && <div className="layer" style={{ zIndex: 5000 }}><art.Over /></div>}
            {splash > 0 && pit && <Splash key={splash} x={pit.x + pit.w / 2} y={pit.y + 250} />}
            {fx && <FxBurst key={fx.n} x={fx.x} y={fx.y} kind={fx.kind} />}
            {bubble && <div className="speechBubble" style={{ left: place.npc.x + place.npc.w * 0.5, top: place.npc.y - 20 }}>{bubble}</div>}
          </div>
        </div>
      </div>
      <button className="backBtn" onClick={onExit} aria-label="Back to town">⬅</button>
      {tried.length > 0 && (
        <div className="keepBar">
          <button className="keepBtn" onClick={keep}>💖 Keep it{cost ? ` · ${cost} 🐚` : ''}</button>
          <button className="undoBtn" onClick={() => { setPreview(null); say('Back to your old look.'); }}>↩ Undo</button>
        </div>
      )}
      <div className="placeName">{place.name}</div>
    </div>
  );
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
