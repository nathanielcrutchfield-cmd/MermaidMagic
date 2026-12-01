// Grown-ups only: a times-table question, then the grown-up PIN (made the first time).
import { useState } from 'react';
import { useSettings } from '../ui/settingsStore';
import { checkPin, hardQuestion, hashPin, newSalt } from '../lib/pin';

const newQuestion = (): [number, number] => [3 + Math.floor(Math.random() * 7), 4 + Math.floor(Math.random() * 6)];
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'];

type Step = 'math' | 'pin' | 'create' | 'confirm' | 'forgot';

export function ParentGate({ onPass, onCancel }: { onPass: () => void; onCancel: () => void }) {
  const { pinHash, pinSalt, set } = useSettings();
  const [step, setStep] = useState<Step>('math');
  const [q, setQ] = useState(newQuestion);
  const [input, setInput] = useState('');
  const [first, setFirst] = useState('');
  const [msg, setMsg] = useState('');
  const [shake, setShake] = useState(0);
  const [forgotLeft, setForgotLeft] = useState(3);
  const isPin = step === 'pin' || step === 'create' || step === 'confirm';

  const wrong = (m: string) => { setInput(''); setMsg(m); setShake((n) => n + 1); };

  async function submit() {
    if (step === 'math' || step === 'forgot') {
      if (input === '' || Number(input) !== q[0] * q[1]) { setQ(step === 'forgot' ? hardQuestion() : newQuestion()); return wrong('Try again'); }
      setInput(''); setMsg('');
      if (step === 'forgot') {
        if (forgotLeft > 1) { setForgotLeft(forgotLeft - 1); setQ(hardQuestion()); return; }
        set({ pinHash: '', pinSalt: '' }); setStep('create'); setMsg('PIN cleared. Make a new one.'); return;
      }
      return setStep(pinHash ? 'pin' : 'create');
    }
    if (input.length !== 4) return wrong('Use 4 numbers');
    if (step === 'pin') return (await checkPin(input, pinSalt, pinHash)) ? onPass() : wrong('That PIN is not right');
    if (step === 'create') { setFirst(input); setInput(''); setMsg(''); return setStep('confirm'); }
    if (step === 'confirm') {
      if (input !== first) { setStep('create'); setFirst(''); return wrong('Those did not match. Start again.'); }
      const salt = newSalt();
      set({ pinSalt: salt, pinHash: await hashPin(input, salt) });
      onPass();
    }
  }

  const press = (k: string) => {
    if (k === '⌫') return setInput((v) => v.slice(0, -1));
    if (k === '✓') return void submit();
    setInput((v) => (v.length < (isPin ? 4 : 3) ? v + k : v));
  };

  const title = { math: '🔒 Grown-ups only', forgot: `🔑 Forgot PIN (${forgotLeft} to go)`, pin: '🔒 Grown-up PIN', create: '🔑 Make a grown-up PIN', confirm: '🔑 Type the PIN again' }[step];
  return (
    <div key={shake} className={shake ? 'shake' : ''}>
      <h3>{title}</h3>
      {step === 'math' || step === 'forgot'
        ? <p style={{ fontSize: 20, margin: 0 }}>What is <b>{q[0]} × {q[1]}</b>?</p>
        : <p style={{ fontSize: 17, margin: 0 }}>{step === 'pin' ? 'Enter your 4-number PIN.' : 'Pick 4 numbers only grown-ups know. Only someone with this PIN can change chores.'}</p>}
      <div className="disp">{isPin ? '●'.repeat(input.length).padEnd(4, '○') : input || ' '}</div>
      {msg && <p className="tiny" style={{ margin: '4px 0', color: '#c2410c', opacity: 1 }}>{msg}</p>}
      <div className="keys">{KEYS.map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}</div>
      <p className="row" style={{ justifyContent: 'center' }}>
        <button className="btn" onClick={onCancel}>Cancel</button>
        {step === 'pin' && <button className="btn" onClick={() => { setStep('forgot'); setQ(hardQuestion()); setForgotLeft(3); setInput(''); setMsg('Answer 3 questions to reset the PIN. Progress is kept.'); }}>Forgot PIN?</button>}
      </p>
    </div>
  );
}
