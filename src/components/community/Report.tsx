'use client';

import { useState } from 'react';
import { reportReasons } from '@/lib/community';
import { EnquiryTurnstile } from '@/components/contact/EnquiryTurnstile';

export default function Report({ id, local }: { id: string; local: boolean }) {
  const [open,setOpen] = useState(false);
  const [busy,setBusy] = useState(false);
  const [sent,setSent] = useState(false);
  const [token,setToken] = useState('');
  const [error,setError] = useState('');
  const [attempt,setAttempt] = useState(0);
  if (sent) return <p role="status" className="mt-4 text-xs text-muted">Reported to the studio.</p>;
  return <div className="mt-2 text-xs text-muted">
    <button className="min-h-10 hover:text-text" aria-expanded={open} onClick={() => {setOpen(!open); setToken('');}}>{open?'Cancel report':'Report'}</button>
    {open && <form onSubmit={async e => {
      e.preventDefault();
      setBusy(true);
      setError('');
      try {
        const reason = new FormData(e.currentTarget).get('reason');
        const response = await fetch('/api/community',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({report:id,reason,token})});
        if (response.ok) setSent(true);
        else setError((await response.json()).error);
      } catch { setError('Report failed. Please retry.'); }
      setToken('');
      setAttempt(a => a+1);
      setBusy(false);
    }}>
      <select aria-label="Report reason" name="reason" className="min-h-11 w-full rounded-xl bg-ground px-2 text-sm text-text">
        {reportReasons.map(reason => <option key={reason}>{reason}</option>)}
      </select>
      {!local && <EnquiryTurnstile key={attempt} action="wall_report" onToken={setToken} />}
      {error && <p role="alert">{error}</p>}
      <button className="min-h-11 text-text underline disabled:opacity-50" disabled={busy || (!local && !token)}>Send report</button>
    </form>}
  </div>;
}
