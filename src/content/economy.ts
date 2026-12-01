// Game numbers. Change these to tune how fast kids earn things.

/** What one approved chore pays. */
export const CHORE_REWARD = { shells: 10, sparkle: 1 };

/** Sparkle levels. Sparkle is never spent and never lost. */
export const TIERS = [
  { at: 0, name: 'Pastel' },
  { at: 5, name: 'Shimmer' },
  { at: 15, name: 'Glitter' },
  { at: 30, name: 'Super Glitter' },
] as const;

/** Sparkle needed to pop each family bubble, in order. */
export const RESCUE_COSTS = [5, 12, 20, 30];

/** Grown-up testing buttons. */
export const TEST_GIFT = { shells: 20, sparkle: 5 };

/** Free play in town: shells for each order ticket done right, and the most per day. */
export const ORDER_REWARD = { shells: 1, maxPerDay: 5 };
