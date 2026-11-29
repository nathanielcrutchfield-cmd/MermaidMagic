// The story. Edit the words freely; keep the ids the same (saves remember which were shown).
// {me} = mermaid name, {twin} = twin name, {name} = the family member in that moment.
import type { GameState } from '../lib/game';

export type Art = 'twin' | 'mermaid' | 'both' | 'family';
export type BeatText = { title: string; text: string; button?: string };

/** Story moments in the order they happen. Each is shown once, when its "when" first becomes true. */
export const BEATS: { id: string; art: Art; when: (s: GameState) => boolean; text: BeatText }[] = [
  {
    id: 'intro', art: 'twin', when: () => true,
    text: {
      title: 'Oh no! Your evil twin trapped your family in magic bubbles!',
      text: "Her name is {twin}, and she's your exact opposite. Only sparkle magic can pop the bubbles, and you earn sparkle by doing your chores!",
      button: "Let's go! 🧜‍♀️",
    },
  },
  {
    id: 'first-sparkle', art: 'twin', when: (s) => s.sparkle >= 1,
    text: {
      title: '{twin} saw you do a chore!',
      text: "\"Hmph! A chore? That won't stop ME!\" But every chore gives you sparkle, and sparkle makes bubbles wobble. Keep going, {me}!",
    },
  },
  {
    id: 'tier-shimmer', art: 'mermaid', when: (s) => s.sparkle >= 5,
    text: { title: 'Your tail is shimmering! ✨', text: 'You reached Shimmer! Your magic is getting stronger. The bubbles are starting to wobble!' },
  },
  {
    id: 'tier-glitter', art: 'both', when: (s) => s.sparkle >= 15,
    text: { title: "You're GLITTERING! ✨✨", text: '"What?! Nobody is supposed to sparkle that much!" {twin} is getting worried. Twinkles follow you everywhere now!' },
  },
  {
    id: 'tier-super', art: 'mermaid', when: (s) => s.sparkle >= 30,
    text: { title: 'SUPER GLITTER! 🌟', text: 'You are the most sparkly mermaid in the whole ocean, {me}! Even {twin} has to cover her eyes!' },
  },
];

/** What each rescued family member says, in rescue order (the last one repeats if the family is big). */
export const RESCUE_LINES: BeatText[] = [
  { title: 'You saved {name}! 💖', text: '"Thank you, {me}! {twin} took the others deeper into the ocean. I know you can save them!"' },
  { title: 'You saved {name}! 💖', text: '"{me}, you found me! I heard {twin} say she is scared of sparkle. Keep shining!"' },
  { title: 'You saved {name}! 💖', text: '"Hooray! We are almost all together again. {twin} is getting grumpy!"' },
  { title: 'You saved {name}! 💖', text: '"You did it, {me}! Your sparkle is the strongest magic in the sea!"' },
];

export const CHAPTER_DONE: BeatText = {
  title: 'Chapter 1 complete! 🎉',
  text: 'You saved your whole family! {twin} swam away to her hideout in the Volcano. "This isn\'t over, {me}!" Chapter 2 is coming soon…',
  button: 'Yay! 🎉',
};

/** One of these is picked each day for the "welcome back" card. */
export const TWIN_TAUNTS = [
  '{twin}: "Chores are boring! Bet you can\'t do even one!"',
  '{twin}: "My bubbles are SUPER strong today. Hee hee!"',
  '{twin}: "I\'m your opposite, so I never make my bed!"',
  '{twin}: "Sparkle? Pfft. I like shadows!"',
  '{twin}: "You\'ll never pop my bubbles… will you?"',
  '{twin}: "I put my shoes on the table. Ha!"',
  '{twin}: "Brushing teeth? Not me! Yuck!"',
];

export const AFTER_CHAPTER_TAUNT = '{twin} is hiding in the Volcano, planning something sneaky…';

export const GREETINGS = { morning: 'Good morning, {me}! 🌅', afternoon: 'Welcome back, {me}! ☀️', evening: 'Good evening, {me}! 🌙' };
