import type { Work } from '@/types/database';

const isAd = (work: Work) => /\b(ad|ads|campaign)\b/i.test(`${work.title} ${work.description}`);

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www\./, ''); } catch { return ''; }
};

/**
 * Illustrated frame shown on a work card until the owner adds a real picture
 * in Admin → Works: a browser window for sites and platforms, a phone for ads.
 * A plain wireframe (the card below already names the project); it never
 * imitates a screenshot.
 */
export default function WorkFrame({ work }: { work: Work }) {
  if (isAd(work)) {
    return (
      <div className="flex aspect-[16/10] items-end justify-center overflow-hidden rounded-2xl bg-surface-2 px-4 pt-6" aria-hidden="true">
        <div className="h-full w-[46%] min-w-[140px] rounded-t-[28px] bg-surface p-2 pb-0 shadow-card">
          <div className="grid h-full grid-rows-[auto_1fr_auto] gap-2 rounded-t-[22px] bg-ground p-3">
            <div className="flex items-center gap-2">
              <span className="size-5 rounded-full bg-action/30" />
              <span className="h-1.5 w-12 rounded-full bg-text/15" />
            </div>
            <div className="rounded-xl bg-action/15" />
            <span className="mb-2 h-6 rounded-full bg-action" />
          </div>
        </div>
      </div>
    );
  }

  const host = work.link ? hostOf(work.link) : '';
  return (
    <div className="flex aspect-[16/10] items-end overflow-hidden rounded-2xl bg-surface-2 pl-6 pt-6" aria-hidden="true">
      <div className="h-full w-full rounded-tl-xl bg-surface shadow-card">
        <div className="flex items-center gap-1.5 border-b border-edge px-3 py-2">
          <span className="size-2 rounded-full bg-text/15" />
          <span className="size-2 rounded-full bg-text/15" />
          <span className="size-2 rounded-full bg-text/15" />
          {host && <span className="ml-2 truncate rounded-full bg-ground px-3 py-0.5 caption-5 text-muted">{host}</span>}
        </div>
        <div className="grid grid-cols-[3fr_2fr] gap-4 p-4">
          <div className="grid content-start gap-2">
            <span className="h-2.5 w-4/5 rounded-full bg-text/80" />
            <span className="h-2.5 w-3/5 rounded-full bg-text/80" />
            <span className="mt-1 h-1.5 w-full rounded-full bg-text/15" />
            <span className="h-1.5 w-4/5 rounded-full bg-text/15" />
            <span className="mt-2 h-5 w-16 rounded-full bg-action" />
          </div>
          <div className="aspect-square rounded-lg bg-action/15" />
        </div>
      </div>
    </div>
  );
}
