'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

type Api = {
  render: (element: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: 'flexible';
    appearance: 'interaction-only';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => string;
  remove: (id: string) => void;
};

export function EnquiryTurnstile({ action, onToken }: {
  action: 'enquiry_home' | 'enquiry_contact';
  onToken: (token: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Api; id: string } | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => () => {
    if (widget.current) widget.current.api.remove(widget.current.id);
    widget.current = null;
  }, []);

  const reportError = () => {
    onToken('');
    setUnavailable(true);
  };

  function render() {
    if (!container.current || widget.current) return;
    const api = (window as Window & { turnstile?: Api }).turnstile;
    if (!api) return reportError();
    widget.current = {
      api,
      id: api.render(container.current, {
        sitekey: '0x4AAAAAAGmjI2Fyi1Hpc2a6',
        action,
        size: 'flexible',
        appearance: 'interaction-only',
        callback: (token) => {
          setUnavailable(false);
          onToken(token);
        },
        'expired-callback': () => onToken(''),
        'error-callback': reportError,
      }),
    };
  }

  return (
    <div>
      <Script id="enquiry-turnstile-script"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive" onReady={render} onError={reportError} />
      <div ref={container} />
      {unavailable && <p role="status" className="text-sm text-muted-foreground">
        The security check couldn’t load. Refresh the page or contact us directly.
      </p>}
    </div>
  );
}
