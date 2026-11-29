// Starting chores. funName is the mermaid name; plainName is what the voice reads.
export type Routine = 'morning' | 'after' | 'bed';
export type Chore = { id: string; icon: string; funName: string; plainName: string; routine: Routine };

export const ROUTINES: Record<Routine, { icon: string; label: string }> = {
  morning: { icon: '🌅', label: 'Morning' },
  after: { icon: '☀️', label: 'After School' },
  bed: { icon: '🌙', label: 'Bedtime' },
};
export const ROUTINE_IDS = Object.keys(ROUTINES) as Routine[];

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
};

export function defaultChores(): Chore[] {
  let n = 0;
  return ROUTINE_IDS.flatMap((routine) =>
    P[routine].map(([icon, funName, plainName]) => ({ id: 'c' + n++, icon, funName, plainName, routine })),
  );
}
