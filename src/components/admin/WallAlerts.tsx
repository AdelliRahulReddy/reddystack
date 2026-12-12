'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function WallAlerts() {
  const [summary,setSummary] = useState('');
  useEffect(() => {
    let stopped = false;
    let last: number | undefined;
    async function check() {
      if (document.hidden) return;
      try {
        const res = await fetch('/api/admin/community-alerts',{ cache:'no-store' });
        if (!res.ok || stopped) return;
        const data = await res.json();
        const fresh = last !== undefined && data.version !== last;
        last = data.version;
        setSummary((fresh ? 'New activity · ' : '')+data.pending+' pending · '+data.reports+' reported · '+data.today+' posted today (UTC)');
      } catch { /* Keep admin navigation available offline. */ }
    }
    void check();
    const timer = setInterval(check,60000);
    document.addEventListener('visibilitychange',check);
    return () => { stopped=true; clearInterval(timer); document.removeEventListener('visibilitychange',check); };
  },[]);
  return summary && <Link href="/admin/community" className="mb-5 block text-sm text-muted-foreground hover:underline" aria-live="polite">Community · {summary}</Link>;
}
