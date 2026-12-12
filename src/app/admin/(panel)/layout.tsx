import type { Metadata } from 'next';
import { headers } from 'next/headers';

import AdminLogout from '@/components/admin/AdminLogout';
import WallAlerts from '@/components/admin/WallAlerts';
import AdminNav from '@/components/admin/AdminNav';
import { getAdminEmail } from '@/lib/admin';

export const metadata: Metadata = {
  title: 'Admin | ReddyStack',
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  // Cloudflare Access blocks strangers before they get here; this re-checks its signed token.
  const email = await getAdminEmail(await headers());
  if (!email) {
    return (
      <main className="grid min-h-dvh place-items-center bg-ink px-4 py-16 text-ivory">
        <div className="max-w-[52ch] rounded-[28px] border border-line bg-raised p-8">
          <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">Not authorised</h1>
          <p className="mt-3 text-muted-foreground">
            The admin opens only after the Cloudflare sign in for the owner email. Open reddystack.com/admin again and
            sign in with the code Cloudflare emails you.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-dvh bg-ink text-ivory">
      <header className="border-b border-line bg-graphite/60 backdrop-blur">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-6">
            <span className="font-display text-lg font-semibold tracking-[-0.02em]">ReddyStack admin</span>
            <AdminNav />
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-faint min-[640px]:inline">{email}</span>
            <AdminLogout />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1120px] px-5 py-8"><WallAlerts />{children}</main>
    </div>
  );
}
