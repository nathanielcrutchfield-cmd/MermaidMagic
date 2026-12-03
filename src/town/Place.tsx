// One play place: everything can be dragged, combined, cooked, eaten, sat on…
import { useEffect, useRef, useState } from 'react';
import { useGame } from '../store';
import { tierIndex } from '../lib/game';
import * as T from '../lib/town';
import type { PlaceDef } from '../content/places/types';
import { chime, say, speak } from '../lib/sound';
import { Mermaid } from '../mermaid/Mermaid';
import { ItemArt, ITEM_NAMES } from './items';
import { SCENE_ART } from './scenes';
import { FxBurst, SceneBubbles, Splash, type FxKind } from './Ambient';
import { useTown } from './townStore';
import { confetti } from '../ui/effects';
import { Cookbook, hasCookbook } from './Cookbook';
import { OrderTicket } from './OrderTicket';
import { isRightOrder, nextOrder, orderWords } from '../lib/orders';
import { orderDone } from '../lib/game';
import { DEFAULT_LOOK } from '../content/cosmetics';
import { applyEffect, changes, keepLook, tryOnCost } from '../lib/salon';
import { CATEGORIES, findOption, type CategoryId, type Look } from '../content/cosmetics';
import { isOwned } from '../lib/game';
import type { Cabinet, Toy } from '../content/places/types';
import { OUT } from '../mermaid/style';
import { useStageScale } from './useStageScale';

const W = 1600, H = 900, ITEM = 96;
const HAND = { x: 114, y: 200 }; // where held things sit, inside the mermaid's 160×264 box


type Drag = { id: string; dx: number; dy: number; x: number; y: number; sx: number; sy: number; moved: boolean; lean: number };

const SOUND = { pop: 1, grab: 1, trash: 2, magic: 3 } as const;

export function Place({ place, onExit }: { place: PlaceDef; onExit: () => void }) {
  const art = SCENE_ART[place.id];
  const rules = place.rules;
  const k = useStageScale(W, H, 'fit');
  const stageRef = useRef<HTMLDivElement>(null);
  // Rooms are saved on the device, so they're as she left them after reopening the app.
  const [scene, setSceneRaw] = useState<T.SceneState>(() => {
    const saved = useTown.getState().scenes[place.id];
    const key = T.layoutKey(rules);
    // A room saved before its layout changed starts fresh, so things sit on the new shelves.
    return saved && saved.layout === key ? T.finishAll(saved, rules) : { ...T.initialScene(rules), layout: key };
  });
  const sceneRef = useRef(scene);
  const setScene = (s0: T.SceneState) => { const s = { ...s0, layout: T.layoutKey(rules) }; sceneRef.current = s; useTown.getState().saveScene(place.id, s); setSceneRaw(s); };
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
  const [fx, setFx] = useState<{ n: number; x: number; y: number; kind: FxKind } | null>(null);
  const wear = useTown((s) => s.wear);
  const [busyStation, setBusyStation] = useState<string | null>(null);
  const [stirring, setStirring] = useState<string | null>(null);
  const thanksRef = useRef(0);
  const [openCab, setOpenCab] = useState<string | null>(null);
  const [eating, setEating] = useState<string | null>(null);
  /** Food on its way to her mouth (eating animation). */
  const [hiddenId, setHiddenId] = useState<string | null>(null);
  const [eatAnim, setEatAnim] = useState<{ kind: string; contents?: string[]; drink: boolean; n: number } | null>(null);
  const [chomp, setChomp] = useState(false);
  const [book, setBook] = useState(false);
  /** Glowing ring showing where something is (from the cookbook). */
  const [spot, setSpot] = useState<{ x: number; y: number; w: number; h: number; n: number } | null>(null);
  function findThing(kind: string) {
    const name = (ITEM_NAMES[kind] ?? kind).replace(/^(A|An) /, '').toLowerCase();
    const show = (x: number, y: number, w: number, h: number, where: string) => {
      setSpot({ x, y, w, h, n: Date.now() }); chime(2); say(`The ${name} ${where}`);
      setTimeout(() => setSpot((sp) => (sp && Date.now() - sp.n >= 3900 ? null : sp)), 4000);
    };
    const it = sceneRef.current.items.find((i) => i.kind === kind && i.id !== sceneRef.current.mermaid.holding);
    if (it) return show(it.x - 60, it.y - 60, 120, 120, 'is right here!');
    const d = rules.dispensers.find((x) => x.spawns === kind);
    if (d) return show(d.x - 10, d.y - 10, d.w + 20, d.h + 20, 'is here. Tap it!');
    const c = (place.cabinets ?? []).find((x) => x.shelves.flat().some((i) => i.kind === kind));
    if (c) return show(c.x - 10, c.y - 10, c.w + 20, c.h + 20, `is in the ${c.name}. Tap it to open!`);
    const made = rules.recipes.find((r) => r.makes === kind && r.station);
    const st = made && rules.stations.find((x) => x.kind === made.station);
    if (st) return show(st.x - 10, st.y - 10, st.w + 20, st.h + 20, `is made here!`);
    const bl = kind === 'smoothie' && rules.stations.find((x) => x.multi);
    if (bl) return show(bl.x - 10, bl.y - 10, bl.w + 20, bl.h + 20, 'is made in the smoothie maker!');
    say(`Look in the cookbook to see how to make the ${name}!`);
  }
  // Order tickets (places with orders, e.g. the Diner).
  const ticketKind = useTown((t) => t.tickets[place.id]);
  const order = place.orders?.find((o) => o.kind === ticketKind);
  const [ticketDone, setTicketDone] = useState(false);
  const ordersToday = useGame((g) => g.ordersToday);
  function newTicket(prev?: string) { if (place.orders?.length) useTown.getState().setTicket(place.id, nextOrder(place.orders, prev).kind); }
  useEffect(() => { if (place.orders?.length && !order) newTicket(); }, [place.id]);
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
    if (voice) speak(line);
    setTimeout(() => { setTalking(false); setBubble(null); }, Math.min(7000, 2600 + line.length * 70));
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
    if (r.wear) {
      const on = useTown.getState().toggleWear(r.wear.slot, r.wear.kind);
      setFx({ n: Date.now(), x: sceneRef.current.mermaid.x, y: sceneRef.current.mermaid.y - 40, kind: 'sparkle' });
      say(on ? `${ITEM_NAMES[r.wear.kind] ?? 'So pretty'}! So cute!` : 'Taking it off!');
    }
    if (r.served) {
      const c = rules.customers?.find((x) => x.id === r.served);
      setFx({ n: Date.now(), x: (c?.x ?? 0) + (c?.w ?? 0) / 2, y: (c?.y ?? 0) + 40, kind: 'hearts' });
      if (order) {
        if (isRightOrder(order, r.servedKind)) {
          let got = 0;
          useGame.getState().apply((s) => { const o = orderDone(s); got = o.shells; return o.state; });
          chime(4); confetti();
          say(`${c?.name}: That is just what I wanted! Thank you!${got ? ` +${got} 🐚` : ''}`);
          setTicketDone(true);
          setTimeout(() => { setTicketDone(false); newTicket(order.kind); }, 1800);
        } else {
          say(`${c?.name}: Yum, thank you! But I still want ${orderWords(order)}.`);
        }
      } else {
        const lines = ['Yum! Thank you!', 'Mmm, delicious!', 'You are the best chef!', 'So yummy! Thank you, friend!'];
        say(`${c?.name}: ${lines[thanksRef.current++ % lines.length]}`);
      }
    }
    if (r.effect && !r.effect.set && !r.effect.toggle && !r.effect.cycle) {
      // A free, just-for-fun effect (the brush).
      setFx({ n: Date.now(), x: sceneRef.current.mermaid.x, y: sceneRef.current.mermaid.y - 90, kind: 'sparkle' });
      setAnim('hop'); setTimeout(() => setAnim(''), 700);
      if (r.say) say(r.say);
    } else if (r.effect) {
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
      if (held && held.kind in rules.eat && !eatAnim) {
        eatAnimation(held, () => setScene(T.eatHeld(sceneRef.current, rules).state));
        return;
      }
      setAnim('hop'); setTimeout(() => setAnim(''), 600);
      return say(held ? `I have ${ITEM_NAMES[held.kind] ?? 'something'}!` : 'Hi!');
    }
    const item = scene.items.find((i) => i.id === id);
    if (!item) return;
    if (rules.containers?.includes(item.kind)) {
      const plate = item.kind === 'plate';
      if (!item.contents?.length) return say(plate ? 'Put food on the plate, then tap it!' : 'Put things in the bowl, then tap it to stir!');
      setStirring(id); chime(2); say(plate ? 'Stack it up!' : 'Stir, stir, stir!');
      setTimeout(() => {
        setStirring(null);
        const r = T.stir(sceneRef.current, rules, id);
        setScene(r.state); chime(3); if (r.say) say(r.say);
      }, 900);
      return;
    }
    if (item.kind in rules.eat && !item.station) return swimAndEat(item);
    setHop(id); setTimeout(() => setHop(null), 500); say(ITEM_NAMES[item.kind] ?? '');
  }

  function dispense(d: T.Dispenser) {
    const s = T.spawn(sceneRef.current, rules, d.id);
    if (s === sceneRef.current) return say('That is enough for now!');
    setScene(s); chime(1); if (d.say) say(d.say);
  }

  const isDrink = (k: string) => /coffee|latte|juice|milk|smoothie/.test(k);
  /** Bring food to her mouth, chomp chomp, then `done` changes the scene. */
  function eatAnimation(food: T.Item, done: () => void) {
    const drink = isDrink(food.kind);
    setEatAnim({ kind: food.kind, contents: food.contents, drink, n: Date.now() });
    chime(1);
    const bites = [500, 760, 1020, 1280];
    bites.forEach((t, i) => setTimeout(() => setChomp(i % 2 === 0), t));
    setTimeout(() => setChomp(false), 1500);
    setTimeout(() => {
      setEatAnim(null);
      done();
      chime(2);
      say(drink ? 'Slurp! Yummy!' : ['Nom nom! Yummy!', 'Mmm, delicious!', 'Crunch crunch! So good!'][food.id.length % 3]);
      setFx({ n: Date.now(), x: sceneRef.current.mermaid.x, y: sceneRef.current.mermaid.y - 110, kind: 'hearts' });
    }, 1600);
  }

  /** Tap food or a drink: she swims over and eats it right there. */
  function swimAndEat(item: T.Item) {
    if (eating) return;
    setEating(item.id);
    const side = item.x > 900 ? -1 : 1;
    const to = { x: clamp(item.x + side * 95, 100, W - 100), y: Math.min(item.y - 40, rules.swimMaxY) };
    setScene({ ...sceneRef.current, mermaid: { ...sceneRef.current.mermaid, x: to.x, y: to.y, zone: undefined } });
    setTimeout(() => {
      const cur = sceneRef.current.items.find((i) => i.id === item.id);
      if (!cur) { setEating(null); return; }
      setHiddenId(item.id);
      eatAnimation(cur, () => {
        const r = T.eatItem(sceneRef.current, rules, item.id);
        setHiddenId(null); setEating(null);
        if (r.ate) setScene(r.state);
      });
    }, 950);
  }

  function tapCabinetItem(c: Cabinet, kind: string, sayIt: string) {
    const s = T.spawnKind(sceneRef.current, rules, kind, c.out);
    if (s === sceneRef.current) return say('That is enough for now!');
    setScene(s); chime(1); say(sayIt);
  }

  function tapBlender(st: T.Station) {
    const pot = sceneRef.current.pots?.[st.id] ?? [];
    if (!pot.length) return say('Drop some fruit in the smoothie maker first!');
    if (busyStation) return;
    setBusyStation(st.id); chime(2); say('Whirrrrr!');
    setTimeout(() => {
      setBusyStation(null);
      const r = T.blend(sceneRef.current, rules, st.id);
      setScene(r.state); chime(4);
      const names = pot.filter((v, i) => pot.indexOf(v) === i).join(' ');
      say(`A ${names} smoothie!`);
    }, 1400);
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
      {art.photo && <div className="roomBlur" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}scenes/${art.photo})` }} />}
      <div className="scroller fitRoom">
        <div style={{ width: W * k, height: H * k, position: 'relative', flex: 'none' }}>
          <div className="tstage" ref={stageRef} style={{ width: W, height: H, transform: `scale(${k})` }}>
            {art.photo && <img className="roomPhoto" src={`${import.meta.env.BASE_URL}scenes/${art.photo}`} alt="" draggable={false} />}
            <div className="layer"><art.Back /></div>
            <button className="npcBtn" style={{ left: place.npc.x, top: place.npc.y, width: place.npc.w, height: place.npc.h }} onClick={() => talk(true)} aria-label={place.npc.name}>
              {art.npcPhoto
                ? <img className="npcPhoto" src={`${import.meta.env.BASE_URL}characters/${art.npcPhoto}${talking ? '-talk' : ''}.webp`} alt="" draggable={false} />
                : <art.Npc talking={talking} />}
            </button>
            {art.Front && <div className="layer"><art.Front /></div>}
            {rules.dispensers.map((d) => <button key={d.id} className="hit" style={{ left: d.x, top: d.y, width: d.w, height: d.h }} onClick={() => dispense(d)} aria-label={d.say} />)}
            {rules.stations.filter((st) => st.multi).map((st) => (
              <button key={st.id} className={`hit blender ${busyStation === st.id ? 'blending' : ''}`} style={{ left: st.x, top: st.y, width: st.w, height: st.h }} onClick={() => tapBlender(st)} aria-label="Smoothie maker">
                <div className="potView">{(scene.pots?.[st.id] ?? []).map((k, i) => <div key={i} className="potItem" style={{ bottom: 70 + i * 30 }}><ItemArt kind={k} /></div>)}</div>
              </button>
            ))}
            {(rules.customers ?? []).map((c) => (
              <div key={c.id} className="customer" style={{ left: c.x, top: c.y, width: c.w, height: c.h, zIndex: 1000 + c.y + c.h / 2 }}>
                <div className="swimBob"><Mermaid look={{ ...DEFAULT_LOOK, ...c.look } as Look} /></div>
                <div className="breath" aria-hidden="true"><span /><span /><span /></div>
                <div className="nameTag">{c.name}</div>
              </div>
            ))}
            {(place.cabinets ?? []).map((c) => (
              <div key={c.id}>
                {openCab === c.id ? (
                  <div className="cabinet" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
                    <svg viewBox={`0 0 ${c.w * 1.6} ${c.h}`} style={{ width: c.w * 1.6, height: c.h }} className="cabArt" aria-hidden="true">
                      <rect x="6" y="6" width={c.w - 12} height={c.h - 12} rx="22" fill="#f4fbff" stroke={OUT} strokeWidth="4" />
                      <rect x="6" y="6" width={c.w - 12} height="30" rx="14" fill="#fff6c2" opacity=".8" />
                      {c.shelves.map((_, i) => <rect key={i} x="14" y={((i + 1) * (c.h - 20)) / c.shelves.length - 4} width={c.w - 28} height="8" rx="4" fill="#bfe8f5" stroke={OUT} strokeWidth="2" />)}
                      <path d={`M${c.w - 4} 8 L${c.w * 1.55} 40 L${c.w * 1.55} ${c.h - 40} L${c.w - 4} ${c.h - 8} Z`} fill={c.color} stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
                      {[0.3, 0.55, 0.8].map((t) => <rect key={t} x={c.w + 14} y={c.h * t - 12} width={c.w * 0.4} height="12" rx="5" fill="#fff" opacity=".7" stroke={OUT} strokeWidth="2" />)}
                    </svg>
                    <button className="cabClose" onClick={() => { setOpenCab(null); chime(1); say('Close the ' + c.name + '!'); }} aria-label={`Close the ${c.name}`} />
                    {c.shelves.map((row, i) => row.map((it, j) => (
                      <button key={it.kind} className="cabItem" aria-label={it.say}
                        style={{ left: 14 + ((c.w - 28) / row.length) * j + ((c.w - 28) / row.length - 64) / 2, top: ((i + 1) * (c.h - 20)) / c.shelves.length - 66 }}
                        onClick={() => tapCabinetItem(c, it.kind, it.say)}>
                        <ItemArt kind={it.kind} />
                      </button>
                    )))}
                  </div>
                ) : (
                  <button className="hit" style={{ left: c.x, top: c.y, width: c.w, height: c.h }} aria-label={`Open the ${c.name}`}
                    onClick={() => { setOpenCab(c.id); chime(2); say(`Open the ${c.name}! What's inside?`); }} />
                )}
              </div>
            ))}
            {order && rules.customers?.[0] && (
              <OrderTicket order={order} done={ticketDone} count={ordersToday} name={rules.customers[0].name}
                x={Math.min(rules.customers[0].x + rules.customers[0].w / 2, 1440)} y={rules.customers[0].y - 20} />
            )}
            {(place.toys ?? []).map((t) => <button key={t.id} className="hit" style={{ left: t.x, top: t.y, width: t.w, height: t.h }} onClick={() => playToy(t)} aria-label={t.say} />)}
            {art.mirror && (
              <div className="mirror" style={{ left: art.mirror.x, top: art.mirror.y, width: art.mirror.w, height: art.mirror.h }}>
                <div className="mirrorMe"><div className="swimBob"><Mermaid look={look} tier={tierIndex(sparkle)} wear={wear} /></div></div>
              </div>
            )}
            {pit && <button className="hit" style={{ left: pit.x, top: pit.y + 220, width: pit.w, height: pit.h - 220, zIndex: 5001 }} onClick={() => { setSplash((n) => n + 1); chime(2); say('Splash!'); }} aria-label="Ball pit" />}
            {cooking.some((id) => scene.items.find((i) => i.id === id)?.station === 'oven') && <div className="ovenGlow" style={art.ovenGlow ? { left: art.ovenGlow.x, top: art.ovenGlow.y, width: art.ovenGlow.w, height: art.ovenGlow.h } : undefined} />}
            <div className="roomShade" />
            <SceneBubbles w={W} h={H} />

            {scene.items.filter((i) => (i.id !== scene.mermaid.holding || drag?.id === i.id) && i.id !== hiddenId).map((i) => {
              const dragging = drag?.id === i.id;
              const x = dragging ? drag.x : i.x, y = dragging ? drag.y : i.y;
              return (
                <div key={i.id} className={`ent item ${dragging ? 'dragging' : 'settle'} ${cooking.includes(i.id) ? 'cooking' : ''} ${hop === i.id ? 'hop' : ''} ${stirring === i.id ? 'stirring' : ''}`}
                  style={{ left: x - ITEM / 2, top: y - ITEM / 2, width: ITEM, height: ITEM, zIndex: dragging ? 4900 : 1000 + Math.round(y) }}
                  data-kind={i.kind} onPointerDown={(e) => start(i.id, e)}>
                  <ItemArt kind={i.kind} contents={i.contents} />
                </div>
              );
            })}

            <div className="floorShadow" style={{ left: mermaidAt.x - 60, top: rules.floorY - 14, zIndex: 999, transform: `scale(${clamp(1 - (rules.floorY - mermaidAt.y - 132) / 600, 0.35, 1)})`, transition: drag?.id === 'mermaid' ? 'none' : undefined }} />
            <div ref={mermaidRef} className={`ent mermaidEnt ${drag?.id === 'mermaid' ? 'dragging' : 'glide'} ${anim} ${mz?.kind === 'trampoline' && !drag ? 'bouncing' : ''}`}
              style={{ left: mermaidAt.x - T.MERMAID_SIZE.w / 2, top: mermaidAt.y - T.MERMAID_SIZE.h / 2, width: T.MERMAID_SIZE.w, height: T.MERMAID_SIZE.h, zIndex: drag?.id === 'mermaid' ? 4900 : 1000 + Math.round(mermaidAt.y) }}
              onPointerDown={(e) => start('mermaid', e)}>
              <div className="mmInner" style={{ transform: `rotate(${drag?.id === 'mermaid' ? drag.lean : 0}deg)` }}>
                <div className={drag?.id === 'mermaid' ? '' : 'swimBob'}><Mermaid look={look} tier={tierIndex(sparkle)} still={drag?.id === 'mermaid'} wear={wear} chomp={chomp} /></div>
              </div>
              <div className="breath" aria-hidden="true"><span /><span /><span /></div>
              {eatAnim && <div key={eatAnim.n} className={`eatFood ${eatAnim.drink ? 'drink' : ''}`} style={{ left: HAND.x - 36, top: HAND.y - 36 }}><ItemArt kind={eatAnim.kind} contents={eatAnim.contents} /></div>}
              {scene.mermaid.holding && !eatAnim && drag?.id !== scene.mermaid.holding && (() => {
                const held = scene.items.find((i) => i.id === scene.mermaid.holding);
                return held && <div className="held" style={{ left: HAND.x - 36, top: HAND.y - 36 }} onPointerDown={(e) => start(held.id, e)}><ItemArt kind={held.kind} contents={held.contents} /></div>;
              })()}
            </div>

            {art.Over && <div className="layer" style={{ zIndex: 5000 }}><art.Over /></div>}
            {splash > 0 && pit && <Splash key={splash} x={pit.x + pit.w / 2} y={pit.y + 250} />}
            {spot && <div key={spot.n} className="findSpot" style={{ left: spot.x, top: spot.y, width: spot.w, height: spot.h }} />}
            {fx && <FxBurst key={fx.n} x={fx.x} y={fx.y} kind={fx.kind} />}
            {bubble && <div className="speechBubble" style={{ left: clamp(place.npc.x + place.npc.w * 0.5, 260, 1340), top: Math.max(place.npc.y - 20, 150) }}>{bubble}</div>}
          </div>
        </div>
      </div>
      <button className="backBtn" onClick={onExit} aria-label="Back to town">⬅</button>
      <div className="rotateHint" aria-hidden="true"><span>📱↻</span> Turn sideways for a bigger room!</div>
      {hasCookbook(place) && <button className="bookBtn" onClick={() => { setBook(true); chime(2); say('The cookbook! Let us make something yummy!'); }} aria-label="Cookbook">📖</button>}
      {book && <Cookbook place={place} onClose={() => setBook(false)} onFind={(kind) => { setBook(false); findThing(kind); }} />}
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
