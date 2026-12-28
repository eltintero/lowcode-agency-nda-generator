'use client';

import { useEffect, useRef, useState } from 'react';

interface TurnstileApi {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
    'timeout-callback': () => void;
  }): string | undefined;
  remove(id: string): void;
}

declare global {
  interface Window { turnstile?: TurnstileApi }
}

const scriptUrl = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let sdk: Promise<TurnstileApi> | undefined;

function loadSdk() {
  if (window.turnstile) return Promise.resolve(window.turnstile);

  sdk ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      window.clearTimeout(timeout);
      script.remove();
      reject(new Error('Turnstile failed to load.'));
    };
    const timeout = window.setTimeout(fail, 10000);
    script.src = scriptUrl;
    script.onload = () => {
      if (!window.turnstile) return fail();
      window.clearTimeout(timeout);
      resolve(window.turnstile);
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch((error) => {
    sdk = undefined;
    throw error;
  });
  return sdk;
}

async function loadSiteKey() {
  const response = await fetch('https://jesus.zo.space/api/public-forms/config', {
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('The public site key could not be loaded.');

  const { siteKey } = await response.json();
  if (typeof siteKey !== 'string' || !siteKey) throw new Error('The public site key is missing.');
  return siteKey;
}

export default function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let widget: { api: TurnstileApi; id: string } | undefined;

    const clearToken = () => {
      if (active) onToken('');
    };
    const showFailure = () => {
      if (!active) return;
      onToken('');
      setFailed(true);
    };

    Promise.all([loadSdk(), loadSiteKey()]).then(([api, sitekey]) => {
      if (!active || !box.current) return;
      const id = api.render(box.current, {
        sitekey,
        action: 'nda-sign',
        callback: (token) => {
          if (!active) return;
          onToken(token);
          setFailed(false);
        },
        'expired-callback': clearToken,
        'error-callback': showFailure,
        'timeout-callback': showFailure,
      });
      if (!id) return showFailure();
      widget = { api, id };
    }).catch(showFailure);

    return () => {
      active = false;
      if (widget) widget.api.remove(widget.id);
    };
  }, [attempt, onToken]);

  return (
    <div className="pointer-events-auto">
      <div ref={box} data-nda-turnstile />
      {failed && (
        <p role="status" className="mt-2 text-sm text-red-600">
          Verification could not finish.{' '}
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => {
              setFailed(false);
              setAttempt((n) => n + 1);
            }}
          >
            Try again
          </button>
        </p>
      )}
    </div>
  );
}
