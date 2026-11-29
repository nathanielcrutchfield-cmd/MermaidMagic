import { useEffect, useState } from 'react';
import { useUI } from './uiStore';

export function Toast() {
  const t = useUI((s) => s.toast);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!t) return;
    setShow(true);
    const h = setTimeout(() => setShow(false), 2600);
    return () => clearTimeout(h);
  }, [t]);
  return <div id="toast" className={show ? 'show' : ''}>{t?.text}</div>;
}
