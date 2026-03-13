import { useState, useEffect, useCallback } from 'react';

// ── PERSISTENT STORAGE HOOK ───────────────────────────────
export const useStore = (key, init) => {
  const [val, setVal] = useState(init);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(key);
        if (r) setVal(JSON.parse(r.value));
      } catch {}
      setReady(true);
    })();
  }, [key]);
  const save = useCallback(async v => {
    setVal(v);
    try { await window.storage.set(key, JSON.stringify(v)); } catch {}
  }, [key]);
  return [val, save, ready];
};

// ── AUTH UTILITIES ────────────────────────────────────────
export const hashPw = async (pw, salt) => {
  const enc = new TextEncoder();
  const km = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' },
    km, 256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
};
export const genSalt  = () => Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2,'0')).join('');
export const genToken = () => Array.from(crypto.getRandomValues(new Uint8Array(32))).map(b => b.toString(16).padStart(2,'0')).join('');
