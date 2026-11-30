// Chimes (Web Audio) and voice (Web Speech). Both fail silently.
let ctx: AudioContext | undefined;

export function chime(notes = 3) {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = ctx || new AC();
    const t = ctx.currentTime;
    [880, 1175, 1568, 2093].slice(0, notes).forEach((f, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const s = t + i * 0.09;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.16, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.5);
      o.connect(g);
      g.connect(ctx!.destination);
      o.start(s);
      o.stop(s + 0.55);
    });
  } catch { /* no sound available */ }
}

import { showCaption } from '../ui/captionStore';
import { useSettings } from '../ui/settingsStore';

/** Show a line as a word bubble (and read it aloud only if a grown-up turned the voice on). */
export function say(text: string) {
  if (!text.trim()) return;
  showCaption(text);
  speak(text);
}

/** Read aloud only (when the voice setting is on). No bubble. */
export function speak(text: string) {
  if (!useSettings.getState().voice) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1.25;
    speechSynthesis.speak(u);
  } catch { /* no voice available */ }
}

/** Strip emoji so the voice doesn't read them out. */
export const speakable = (t: string) => t.replace(/[^\w\s!',.?]/g, '');
