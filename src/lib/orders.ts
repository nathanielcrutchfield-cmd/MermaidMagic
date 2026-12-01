// Order tickets: pick the next one (never the same twice in a row) and check what was served.
import type { Order } from '../content/places/types';

export function nextOrder(orders: Order[], previous?: string, rand = Math.random): Order {
  const choices = orders.length > 1 ? orders.filter((o) => o.kind !== previous) : orders;
  return choices[Math.floor(rand() * choices.length) % choices.length];
}

export const isRightOrder = (order: Order | undefined, servedKind: string | undefined) => !!order && order.kind === servedKind;

/** "Pancakes with syrup, please!" → "pancakes with syrup" (for the friendly reminder). */
export const orderWords = (o: Order) => o.text.replace(/, please!?$/i, '').replace(/^(A|An) /, '').toLowerCase();
