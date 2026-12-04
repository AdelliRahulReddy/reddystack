import type { Work } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import LineIcon from '@/components/blocks/LineIcon';
import WorkPicture, { hasWorkImage } from './WorkPicture';

const GROUPS = {
  client: { title: 'Client work', note: 'Paid work for real businesses.' },
  portfolio: { title: 'Our own projects', note: 'Demos and personal work, labelled as such. Never shown as client results.' },
} as const;

const isAd = (work: Work) => /(ad|ads|campaign)/i.test(`${work.title} ${work.description}`);

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www./, ''); } catch { return ''; }
};

function WorkItem({ work, level, wide }: { work: Work; level: 3 | 4; wide?: boolean }) {
  const Title = level === 3 ? 'h3' : 'h4';
  const picture = hasWorkImage(work);
  const host = work.link ? hostOf(work.link) : '';
  const label = <p className="pill-label">{work.work_type === 'client' ? 'Client work' : 'Our own project'}</p>;
  const link = work.link && (
    <a href={work.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
      Visit {host || 'the live site'} <span aria-hidden="true">↗</span>
    </a>
  );

  // Without a real picture the card is text first: what it is, who it was for, what was built.
  if (!picture) {
    return (
      <article className="card-soft flex flex-col p-6 lg:p-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="icon-tile"><LineIcon name={isAd(work) ? 'ads' : 'page'} className="size-6" /></span>
          {label}
        </div>
        <Title className="mt-6 heading-5">{work.title}</Title>
        {work.client_name && <p className="mt-1 body-4 text-muted">{work.client_name}</p>}
        {work.description && <p className="mt-3 max-w-[60ch] flex-1 body-3 text-muted">{work.description}</p>}
        {link && <p className="mt-6 border-t border-edge pt-4">{link}</p>}
      </article>
    );
  }

  return (
    <article className={wide ? 'card-soft grid items-center gap-x-8 p-4 min-[700px]:col-span-2 min-[700px]:grid-cols-2' : 'card-soft p-4'}>
      <WorkPicture work={work} />
      <div className={wide ? 'px-2 pb-2 pt-6 min-[700px]:pt-0' : 'px-2 pb-2 pt-6'}>
        {label}
        <Title className="mt-4 heading-6">{work.title}</Title>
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
            <div className={`grid gap-4 min-[700px]:grid-cols-2 ${list.length >= 3 ? 'min-[1025px]:grid-cols-3' : ''}`}>
              {list.map((work) => <WorkItem key={work.id} work={work} level={headingLevel === 2 ? 3 : 4} wide={list.length === 1} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
