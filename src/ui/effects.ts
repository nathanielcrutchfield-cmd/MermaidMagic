import { useUI } from './uiStore';

export function toast(text: string) {
  useUI.getState().set({ toast: { text, n: Date.now() } });
}

const BITS = ['✨', '🫧', '🐚', '💖', '⭐'];

/** Burst of emoji from the middle of the screen. Skipped for reduced motion. */
export function confetti() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('div');
    s.className = 'conf';
    s.textContent = BITS[i % BITS.length];
    s.style.left = 40 + Math.random() * 20 + 'vw';
    s.style.top = '40vh';
    s.style.setProperty('--dx', Math.random() * 90 - 45 + 'vw');
    s.style.setProperty('--dy', Math.random() * 70 - 45 + 'vh');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1900);
  }
}
