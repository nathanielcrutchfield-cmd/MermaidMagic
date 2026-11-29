import { useState } from 'react';

const newQuestion = (): [number, number] => [3 + Math.floor(Math.random() * 7), 4 + Math.floor(Math.random() * 6)];
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'];

/** Grown-ups only: a multiplication question kids are unlikely to answer. */
export function ParentGate({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const [q, setQ] = useState(newQuestion);
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(0);

  const press = (k: string) => {
    if (k === '⌫') return setInput((v) => v.slice(0, -1));
    if (k === '✓') {
      if (Number(input) === q[0] * q[1] && input !== '') return onPass();
      setQ(newQuestion());
      setInput('');
      setShake((n) => n + 1);
      return;
    }
    setInput((v) => (v.length < 3 ? v + k : v));
  };

  return (
    <div key={shake} className={shake ? 'shake' : ''}>
      <h3>🔒 Grown-ups only</h3>
      <p style={{ fontSize: 20, margin: 0 }}>What is <b>{q[0]} × {q[1]}</b>?</p>
      <div className="disp">{input || ' '}</div>
      <div className="keys">{KEYS.map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}</div>
      <p><button className="btn" onClick={onCancel}>Cancel</button></p>
    </div>
  );
}
