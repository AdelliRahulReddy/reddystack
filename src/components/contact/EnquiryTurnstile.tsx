'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

type Api = {
  render: (element: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: 'flexible' | 'compact';
    appearance: 'interaction-only';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => string;
  remove: (id: string) => void;
};

export function EnquiryTurnstile({ action, onToken }: {
  action: 'enquiry_home' | 'enquiry_contact' | 'wall_post' | 'wall_report';
  onToken: (token: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(action !== 'enquiry_home');
  useEffect(() => {
    if (requested) return;
    const form = container.current?.closest('form');
    if (!form || !('IntersectionObserver' in window)) {
      setRequested(true);
      return;
    }
    const start = () => setRequested(true);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) start();
    }, { rootMargin: '600px' });
    observer.observe(form);
    form.addEventListener('focusin', start);
    return () => {
      observer.disconnect();
      form.removeEventListener('focusin', start);
    };
  }, [requested]);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const node = container.current;
    const api = (window as Window & { turnstile?: Api }).turnstile;
    if (!node || !ready || !api) return;
    let id: string | undefined;
    let compact: boolean | undefined;
    function render(element: HTMLElement, turnstile: Api) {
      const small = element.clientWidth < 300;
      if (!element.clientWidth || compact === small) return;
      compact = small;
      if (id !== undefined) {
        turnstile.remove(id);
        onToken('');
      }
      id = turnstile.render(element, {
        sitekey: '0x4AAAAAAGmjI2Fyi1Hpc2a6',
        action,
        size: small ? 'compact' : 'flexible',
        appearance: 'interaction-only',
        callback: token => {
          setUnavailable(false);
          onToken(token);
        },
        'expired-callback': () => onToken(''),
        'error-callback': () => {
          onToken('');
          setUnavailable(true);
        },
      });
    }
    render(node, api);
    const observer = new ResizeObserver(() => render(node, api));
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (id !== undefined) api.remove(id);
    };
  }, [action, onToken, ready]);

  return (
    <div className="min-w-0">
      {requested && <Script id="enquiry-turnstile-script"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive" onReady={() => setReady(true)} onError={() => { onToken(''); setUnavailable(true); }} />}
      <div ref={container} />
      {unavailable && <p role="status" className="text-sm text-muted-foreground">
        The security check couldn’t load. Refresh the page or contact us directly.
      </p>}
    </div>
  );
}
