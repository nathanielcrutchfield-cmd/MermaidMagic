// Grown-up PIN: stored only as a salted hash on the device, never as the digits.
export function newSalt(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}

export async function hashPin(pin: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, '0')).join('');
}

export const checkPin = async (pin: string, salt: string, hash: string) => (await hashPin(pin, salt)) === hash;

/** Harder question for "forgot PIN" (two-digit × one-digit). */
export const hardQuestion = (): [number, number] => [12 + Math.floor(Math.random() * 8), 3 + Math.floor(Math.random() * 7)];
