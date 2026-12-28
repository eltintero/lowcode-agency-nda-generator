'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window { turnstile?: any }
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  callback.current = onToken;

  useEffect(() => {
    let id: string | undefined;
    const timer = setInterval(() => {
      if (!window.turnstile || !box.current) return;
      clearInterval(timer);
      id = window.turnstile.render(box.current, {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
        callback: (t: string) => callback.current(t),
        'expired-callback': () => callback.current(''),
        'error-callback': () => callback.current(''),
      });
    }, 100);
    if (!document.querySelector(`script[src="${SRC}"]`)) {
      const s = document.createElement('script');
      s.src = SRC;
      s.async = true;
      document.head.appendChild(s);
    }
    return () => {
      clearInterval(timer);
      if (id) window.turnstile?.remove(id);
    };
  }, []);

  return <div ref={box} />;
}
