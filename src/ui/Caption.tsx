import { useEffect, useState } from 'react';
import { useCaption } from './captionStore';
import { useUI } from './uiStore';

/** Big word bubble: every line in the game appears here as text to read. */
export function Caption() {
  const { text, n } = useCaption();
  const [show, setShow] = useState(false);
  const low = useUI((u) => u.tab === 'town' && u.started);
  const grownUp = useUI((u) => u.modal === 'gate' || u.modal === 'parent');
  useEffect(() => {
    if (!text) return;
    setShow(true);
    const h = setTimeout(() => setShow(false), Math.min(7000, 2400 + text.length * 70));
    return () => clearTimeout(h);
  }, [text, n]);
  if (!show || !text || grownUp) return null;
  return <div key={n} className={`caption ${low ? 'low' : ''}`} role="status">{text}</div>;
}
