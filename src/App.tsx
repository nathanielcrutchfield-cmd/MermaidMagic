import { useEffect, useState } from 'react';
import { useGame } from './store';
import { dailyReset, isAsleep } from './lib/game';
import { chime, say } from './lib/sound';
import { useUI, type Tab } from './ui/uiStore';
import { confetti, toast } from './ui/effects';
import { Header, Nav } from './ui/Header';
import { Bubbles } from './ui/Bubbles';
import { Toast } from './ui/Toast';
import { Lagoon } from './screens/Lagoon';
import { Chores } from './screens/Chores';
import { DressUp } from './screens/DressUp';
import { Rescue } from './screens/Rescue';
import { ParentGate } from './grownup/ParentGate';
import { GrownUpCorner } from './grownup/GrownUpCorner';
import { Mermaid } from './mermaid/Mermaid';

const INTRO = 'Oh no! Your evil twin trapped your family in magic bubbles! She is your exact opposite. Only sparkle magic can pop the bubbles, and you earn sparkle by doing your chores!';

/** Wait until saved progress has loaded from the device. */
function useHydrated() {
  const [ok, setOk] = useState(useGame.persist.hasHydrated());
  useEffect(() => useGame.persist.onFinishHydration(() => setOk(true)), []);
  return ok;
}

export function App() {
  const hydrated = useHydrated();
  const ui = useUI();
  const g = useGame();

  // Show the story intro the first time.
  useEffect(() => {
    if (hydrated && !useGame.getState().introSeen) useUI.getState().set({ modal: 'intro' });
  }, [hydrated]);

  // New day while the app stayed open → reset chores when it comes back.
  useEffect(() => {
    const onShow = () => { if (document.visibilityState === 'visible') useGame.getState().apply((s) => dailyReset(s)); };
    document.addEventListener('visibilitychange', onShow);
    return () => document.removeEventListener('visibilitychange', onShow);
  }, []);

  const night = ui.tab === 'home' && isAsleep(g);
  useEffect(() => { document.body.classList.toggle('night', night); }, [night]);

  if (!hydrated) return <div className="loading">🧜‍♀️</div>;

  const goTab = (t: Tab) => {
    ui.set({ tab: t });
    if (t === 'dress') say('Dress up your mermaid!');
    if (t === 'rescue') say('Pop the bubbles to save your family!');
  };

  const closeGrownUp = () => {
    const msg = useUI.getState().later;
    ui.set({ modal: null, later: '' });
    if (msg) setTimeout(() => { toast(`✨ ${msg} ✨`); confetti(); chime(4); say(msg); }, 250);
  };

  const startGame = () => {
    g.apply((s) => ({ ...s, introSeen: true }));
    ui.set({ modal: null, tab: 'dress' });
    say('First, design your very own mermaid!');
  };

  const screen = { home: <Lagoon />, chores: <Chores />, dress: <DressUp />, rescue: <Rescue /> }[ui.tab];

  return (
    <>
      <Bubbles />
      <div id="app">
        <Header onLock={() => ui.set({ modal: 'gate' })} />
        <main>{screen}</main>
        <Nav onTab={goTab} />
      </div>
      <div id="modal" className={ui.modal ? 'show' : ''}>
        <div className="box">
          {ui.modal === 'intro' && (
            <>
              <div className="introMm"><Mermaid look={g.look} twin /></div>
              <h3>Oh no! Your evil twin trapped your family in magic bubbles!</h3>
              <p style={{ fontSize: 19 }}>She's your exact opposite. Only <b>sparkle magic</b> can pop the bubbles — and you earn sparkle by doing your chores!</p>
              <div className="row" style={{ justifyContent: 'center' }}>
                <button className="btn" onClick={() => say(INTRO)}>🔊 Hear it</button>
                <button className="btn go" onClick={startGame}>Let's go! 🧜‍♀️</button>
              </div>
            </>
          )}
          {ui.modal === 'gate' && <ParentGate onPass={() => ui.set({ modal: 'parent' })} onCancel={() => ui.set({ modal: null })} />}
          {ui.modal === 'parent' && <GrownUpCorner onClose={closeGrownUp} />}
        </div>
      </div>
      <Toast />
    </>
  );
}
