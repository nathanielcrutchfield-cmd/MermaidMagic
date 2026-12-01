import { useEffect, useState } from 'react';
import { useGame } from './store';
import { dailyReset, isAsleep, todayKey } from './lib/game';
import { markShown, storyToShow } from './lib/story';
import { chime, say } from './lib/sound';
import { useUI, type Tab } from './ui/uiStore';
import { confetti } from './ui/effects';
import { Header, Nav } from './ui/Header';
import { Bubbles } from './ui/Bubbles';
import { Toast } from './ui/Toast';
import { Lagoon } from './screens/Lagoon';
import { Chores } from './screens/Chores';
import { DressUp } from './screens/DressUp';
import { Rescue } from './screens/Rescue';
import { ParentGate } from './grownup/ParentGate';
import { GrownUpCorner } from './grownup/GrownUpCorner';
import { StoryCard } from './ui/StoryCard';
import { TitleScreen } from './ui/TitleScreen';
import { Town } from './town/Town';
import { Caption } from './ui/Caption';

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

  // Story: when nothing else is open, show any new story moment (or the once-a-day welcome).
  // A short pause lets celebrations (confetti, level-up) play first.
  useEffect(() => {
    if (!hydrated || !ui.started || ui.modal) return;
    const pages = storyToShow(g, todayKey(), new Date().getHours());
    if (!pages.length) return;
    const t = setTimeout(() => useUI.getState().set({ modal: 'story', story: { pages, replay: false } }), 900);
    return () => clearTimeout(t);
  }, [hydrated, ui.started, ui.modal, g]);

  // New day while the app stayed open → reset chores when it comes back.
  useEffect(() => {
    const onShow = () => { if (document.visibilityState === 'visible') useGame.getState().apply((s) => dailyReset(s)); };
    document.addEventListener('visibilitychange', onShow);
    return () => document.removeEventListener('visibilitychange', onShow);
  }, []);

  const night = ui.tab === 'home' && isAsleep(g);
  useEffect(() => { document.body.classList.toggle('night', night); }, [night]);
  // Painted background for each screen (public/scenes/*.webp).
  const bg = ui.tab === 'home' ? (night ? 'lagoon-night' : 'lagoon-day') : ui.tab === 'chores' ? 'chores' : ui.tab === 'rescue' ? 'rescue' : ui.tab === 'dress' ? 'lagoon-day' : '';
  useEffect(() => {
    document.body.style.backgroundImage = bg ? `url(${import.meta.env.BASE_URL}scenes/${bg}.webp)` : '';
    document.body.classList.toggle('painted', !!bg);
  }, [bg]);

  if (!hydrated) return <div className="loading">🧜‍♀️</div>;
  if (!ui.started) return <><Bubbles /><TitleScreen onPlay={() => ui.set({ started: true })} /><Caption /></>;

  const goTab = (t: Tab) => {
    ui.set({ tab: t });
    if (t === 'dress') say('Dress up your mermaid!');
    if (t === 'rescue') say('Pop the bubbles to save your family!');
    if (t === 'town') say('Ocean Town! Where do you want to swim?');
  };

  const closeGrownUp = () => {
    const msg = useUI.getState().later;
    ui.set({ modal: null, later: '' });
    if (msg) setTimeout(() => { confetti(); chime(4); say(`✨ ${msg} ✨`); }, 250);
  };

  const finishStory = () => {
    const st = useUI.getState().story;
    const firstTime = !!st && !st.replay && st.pages.some((p) => p.id === 'intro');
    if (st && !st.replay) g.apply((s) => markShown(s, st.pages, todayKey()));
    ui.set({ modal: null, story: null, ...(firstTime ? { tab: 'dress' as Tab } : {}) });
    if (firstTime) say('First, design your very own mermaid!');
  };

  const screen = { home: <Lagoon />, chores: <Chores />, dress: <DressUp />, rescue: <Rescue />, town: <Lagoon /> }[ui.tab];

  return (
    <>
      <Bubbles />
      <div id="app">
        <Header onLock={() => ui.set({ modal: 'gate' })} />
        <main>{screen}</main>
        <Nav onTab={goTab} />
      </div>
      {ui.tab === 'town' && <Town onExit={() => ui.set({ tab: 'home' })} />}
      <div id="modal" className={ui.modal ? 'show' : ''}>
        <div className="box">
          {ui.modal === 'story' && ui.story && <StoryCard key={ui.story.pages.map((p) => p.id).join()} pages={ui.story.pages} replay={ui.story.replay} onDone={finishStory} />}
          {ui.modal === 'gate' && <ParentGate onPass={() => ui.set({ modal: 'parent' })} onCancel={() => ui.set({ modal: null })} />}
          {ui.modal === 'parent' && <GrownUpCorner onClose={closeGrownUp} />}
        </div>
      </div>
      <Toast />
      <Caption />
    </>
  );
}
