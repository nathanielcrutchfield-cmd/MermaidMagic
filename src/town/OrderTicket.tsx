// A paper order ticket held up by a mermaid friend. Words first (reading practice); 💡 shows a picture hint.
import { useState } from 'react';
import type { Order } from '../content/places/types';
import { ItemArt } from './items';
import { say } from '../lib/sound';

export function OrderTicket({ order, done, count, name, x, y }: { order: Order; done: boolean; count: number; name: string; x: number; y: number }) {
  const [hint, setHint] = useState(false);
  return (
    <div className={`ticket ${done ? 'done' : ''}`} style={{ left: x, top: y }} key={order.kind}>
      <div className="tkTop"><span>🧾 {name}'s order</span>{count > 0 && <b>⭐ {count}</b>}</div>
      <button className="tkText" onClick={() => say(order.text)}>{order.text}</button>
      {hint && <div className="tkHint"><ItemArt kind={order.kind} /></div>}
      {!done && <button className="tkHintBtn" onClick={() => setHint(!hint)} aria-label="Picture hint">{hint ? '🙈' : '💡'}</button>}
      {done && <div className="tkStamp">Done!</div>}
    </div>
  );
}
