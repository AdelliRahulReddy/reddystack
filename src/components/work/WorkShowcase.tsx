import type { Work } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import LineIcon from '@/components/blocks/LineIcon';
import WorkPicture, { hasWorkImage } from './WorkPicture';
import { tiltAt } from '@/components/blocks/Scrap';

const GROUPS = {
  client: { title: 'Client work', note: 'Paid work for real businesses.' },
  portfolio: { title: 'Our own projects', note: 'Demos and personal work, labelled as such. Never shown as client results.' },
} as const;

const isAd = (work: Work) => /(ad|ads|campaign)/i.test(`${work.title} ${work.description}`);

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www./, ''); } catch { return ''; }
};

function WorkItem({ work, level, wide, index }: { work: Work; level: 3 | 4; wide?: boolean; index: number }) {
  const Title = level === 3 ? 'h3' : 'h4';
  const picture = hasWorkImage(work);
  const host = work.link ? hostOf(work.link) : '';
  const client = work.work_type === 'client';
  // Client work is a green zigzag sticker; our own projects a dashed outline (as on the homepage).
  const label = <p className={client ? 'zig inline-block bg-green px-5 py-1.5 mono-label text-[11px] text-text' : 'inline-block border-2 border-dashed border-text px-3 py-1 mono-label text-[11px]'}>{client ? 'Client work' : 'Our own project'}</p>;
  const card = { borderTop: `4px solid ${client ? '#1FA76A' : '#2D5BE3'}`, rotate: tiltAt(index) };
  const link = work.link && (
    <a href={work.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 mono-label text-xs text-text underline underline-offset-4 hover:text-action-text">
      Visit {host || 'the live site'} <span aria-hidden="true">↗</span>
    </a>
  );

  // Without a real picture the card is text first: what it is, who it was for, what was built.
  if (!picture) {
    return (
      <article className="relative flex flex-col bg-surface p-6 shadow-card lg:p-8" style={card}>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="icon-tile"><LineIcon name={isAd(work) ? 'ads' : 'page'} className="size-6" /></span>
          {label}
        </div>
        <Title className="mt-6 font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{work.title}</Title>
        {work.client_name && <p className="mt-1 mono-label text-[11px] text-muted">{work.client_name}</p>}
        {work.description && <p className="mt-3 max-w-[60ch] flex-1 body-3 text-muted">{work.description}</p>}
        {link && <p className="rule-dash mt-6 pt-3">{link}</p>}
      </article>
    );
  }

  return (
    <article className={wide ? 'grid items-center gap-x-8 bg-surface p-4 shadow-card min-[700px]:col-span-2 min-[700px]:grid-cols-2' : 'bg-surface p-4 shadow-card'} style={card}>
      <WorkPicture work={work} />
      <div className={wide ? 'px-2 pb-2 pt-6 min-[700px]:pt-0' : 'px-2 pb-2 pt-6'}>
        {label}
        <Title className="mt-4 font-display text-[24px] font-bold leading-tight tracking-[-0.02em]">{work.title}</Title>
        {work.client_name && <p className="mt-1 body-6 text-muted">{work.client_name}</p>}
        {work.description && <p className="mt-3 max-w-[48ch] body-3 text-muted">{work.description}</p>}
        {link && <p className="mt-4">{link}</p>}
      </div>
    </article>
  );
}

/**
 * Client work first, then our own projects: two clearly titled groups that are
 * never mixed. Each group has its title and note, then one card per project.
 */
export default function WorkShowcase({ works, headingLevel = 3 }: { works: WorkGroups; headingLevel?: 2 | 3 }) {
  const Group = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="grid gap-10 lg:gap-16">
      {(['client', 'portfolio'] as const).map((type) => {
        const list = works[type];
        if (list.length === 0) return null;
        return (
          <div key={type}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <Group className={headingLevel === 2 ? 'heading-2' : 'heading-5'}>
                {GROUPS[type].title}
              </Group>
              <p className="max-w-[44ch] body-6 text-muted">{GROUPS[type].note}</p>
            </div>
            <div className={`grid gap-8 min-[700px]:grid-cols-2 ${list.length >= 3 ? 'min-[1025px]:grid-cols-3' : ''}`}>
              {list.map((work, i) => <WorkItem key={work.id} index={i} work={work} level={headingLevel === 2 ? 3 : 4} wide={list.length === 1} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
