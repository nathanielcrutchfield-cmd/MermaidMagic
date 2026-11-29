// The people in the bubbles (names editable in Grown-up Corner).
export type FamilyMember = { id: string; name: string; icon: string };

export const DEFAULT_FAMILY: FamilyMember[] = [
  { id: 'f0', name: 'Mom', icon: '👩' },
  { id: 'f1', name: 'Dad', icon: '👨' },
  { id: 'f2', name: 'Grandma', icon: '👵' },
  { id: 'f3', name: 'Puppy', icon: '🐶' },
];
