// Chores. funName is the mermaid name; plainName is what shows underneath.
// Grown-ups edit these in Grown-up Corner; this file has the starting set and the idea library.
import { CHORE_REWARD } from './economy';

export type Routine = 'morning' | 'after' | 'bed' | 'anytime';
export type Chore = {
  id: string; icon: string; funName: string; plainName: string; routine: Routine;
  /** Days it happens, 0 = Sunday … 6 = Saturday. */
  days: number[];
  shells: number;
  sparkle: number;
  /** Off = trusted chore, counts as soon as it's tapped. */
  needsApproval: boolean;
  paused: boolean;
};

export const ROUTINES: Record<Routine, { icon: string; label: string }> = {
  morning: { icon: '🌅', label: 'Morning' },
  after: { icon: '☀️', label: 'After School' },
  bed: { icon: '🌙', label: 'Bedtime' },
  anytime: { icon: '⭐', label: 'Anytime' },
};
export const ROUTINE_IDS = Object.keys(ROUTINES) as Routine[];
export const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
export const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Icons a grown-up can pick for a chore, grouped. */
export const CHORE_ICONS: Record<string, string[]> = {
  Morning: ['🛏️', '🪥', '👕', '🥣', '🎒', '🧦', '👟', '⏰', '🌅', '🧴'],
  Hygiene: ['🛁', '🚿', '🧼', '🪮', '💇‍♀️', '🧻', '🦷', '💅'],
  Room: ['🧸', '🧺', '👗', '📦', '🗑️', '🧹', '🪣', '🛋️'],
  Kitchen: ['🍽️', '🥄', '🥛', '🍎', '🥕', '🧽', '🫙', '🥪'],
  School: ['📚', '✏️', '📖', '🖍️', '🎹', '🧮', '🔤', '🎨'],
  Pets: ['🐶', '🐱', '🐟', '🐰', '🐢', '🦜', '🦴', '💧'],
  Outdoor: ['🌱', '🌻', '🚲', '🍂', '❄️', '🚗', '📬', '⚽'],
  Kindness: ['💖', '🤗', '👋', '🎁', '🙏', '😊', '🤝', '🌈'],
};

const P: Record<Routine, [string, string, string][]> = {
  morning: [
    ['🛏️', 'Fluff the Clam Bed', 'Make your bed'],
    ['🪥', 'Polish your Pearls', 'Brush your teeth'],
    ['👕', 'Pick a Sea Outfit', 'Get dressed'],
    ['🥣', 'Fish Breakfast', 'Eat breakfast'],
    ['🎒', 'Pack the Treasure Bag', 'Pack your backpack'],
  ],
  after: [
    ['🎒', 'Unpack the Treasure Bag', 'Unpack your backpack'],
    ['📚', 'Read with the Dolphins', 'Reading or homework'],
    ['👟', 'Park your Fins', 'Put your shoes away'],
    ['🧸', 'Tidy the Coral Reef', 'Clean up your room'],
    ['🍽️', 'Set the Sea Table', 'Help set the table'],
  ],
  bed: [
    ['🛁', 'Splash Time', 'Take a bath'],
    ['🌙', 'Moon Jammies', 'Put on pajamas'],
    ['🪥', 'Night Pearl Polish', 'Brush your teeth'],
    ['👗', "Pick Tomorrow's Outfit", 'Pick clothes for tomorrow'],
    ['😴', 'Lights Out', 'Get in bed'],
  ],
  anytime: [],
};

/** Ready-made chores a grown-up can add with one tap. */
export const CHORE_IDEAS: { icon: string; funName: string; plainName: string; routine: Routine }[] = [
  ...(['morning', 'after', 'bed'] as Routine[]).flatMap((routine) => P[routine].map(([icon, funName, plainName]) => ({ icon, funName, plainName, routine }))),
  { icon: '🧦', funName: 'Sock Seahorses', plainName: 'Put on socks', routine: 'morning' },
  { icon: '🪮', funName: 'Comb your Mermaid Hair', plainName: 'Brush your hair', routine: 'morning' },
  { icon: '🧼', funName: 'Bubble Hands', plainName: 'Wash your hands', routine: 'anytime' },
  { icon: '🧺', funName: 'Laundry Lagoon', plainName: 'Put dirty clothes in the basket', routine: 'bed' },
  { icon: '👗', funName: 'Fold the Seaweed', plainName: 'Put clean clothes away', routine: 'after' },
  { icon: '🍽️', funName: 'Clear the Sea Table', plainName: 'Clear your plate', routine: 'after' },
  { icon: '🥕', funName: 'Veggie Treasure', plainName: 'Eat your vegetables', routine: 'after' },
  { icon: '🐶', funName: 'Feed the Sea Pup', plainName: 'Feed the pet', routine: 'anytime' },
  { icon: '💧', funName: 'Fill the Water Bowl', plainName: "Fill the pet's water", routine: 'anytime' },
  { icon: '🌱', funName: 'Water the Sea Garden', plainName: 'Water the plants', routine: 'anytime' },
  { icon: '🗑️', funName: 'Trash Crab Patrol', plainName: 'Take out the trash', routine: 'anytime' },
  { icon: '🎹', funName: 'Siren Song Practice', plainName: 'Practice music', routine: 'after' },
  { icon: '✏️', funName: 'Scribble Shells', plainName: 'Practice writing', routine: 'after' },
  { icon: '🧮', funName: 'Count the Pearls', plainName: 'Practice math', routine: 'after' },
  { icon: '📖', funName: 'Bedtime Story Cove', plainName: 'Read a bedtime book', routine: 'bed' },
  { icon: '🧹', funName: 'Sweep the Sandbar', plainName: 'Help sweep', routine: 'anytime' },
  { icon: '🤗', funName: 'Kindness Bubble', plainName: 'Do something kind', routine: 'anytime' },
  { icon: '🙏', funName: 'Thank You Wave', plainName: 'Say thank you', routine: 'anytime' },
  { icon: '🛋️', funName: 'Fluff the Sea Cushions', plainName: 'Tidy the living room', routine: 'anytime' },
  { icon: '🚗', funName: 'Treasure Hunt in the Car', plainName: 'Clean up the car', routine: 'anytime' },
];

export function newChore(id: string, c: Partial<Chore> & { plainName: string }): Chore {
  const plainName = c.plainName.trim();
  return {
    id, routine: c.routine ?? 'anytime', icon: c.icon?.trim() || '⭐', plainName, funName: c.funName?.trim() || plainName,
    days: c.days?.length ? [...c.days].sort() : [...EVERY_DAY], shells: c.shells ?? CHORE_REWARD.shells, sparkle: c.sparkle ?? CHORE_REWARD.sparkle,
    needsApproval: c.needsApproval ?? true, paused: c.paused ?? false,
  };
}

export function defaultChores(): Chore[] {
  let n = 0;
  return (['morning', 'after', 'bed'] as Routine[]).flatMap((routine) =>
    P[routine].map(([icon, funName, plainName]) => newChore('c' + n++, { icon, funName, plainName, routine })),
  );
}

/** "Every day", "Weekdays", "Weekends" or "Mon, Wed, Fri". */
export function daysLabel(days: number[]): string {
  const d = [...days].sort().join();
  if (d === '0,1,2,3,4,5,6') return 'Every day';
  if (d === '1,2,3,4,5') return 'Weekdays';
  if (d === '0,6') return 'Weekends';
  return days.slice().sort().map((i) => DAY_NAMES[i].slice(0, 3)).join(', ');
}
