import type { Work } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import WorkPicture from './WorkPicture';

const GROUPS = {
  client: { title: 'Client work', note: 'Paid work for real businesses.' },
  portfolio: { title: 'Our own projects', note: 'Demos and personal work, labelled as such. Never shown as client results.' },
} as const;

function WorkItem({ work, level, wide }: { work: Work; level: 3 | 4; wide?: boolean }) {
  const Title = level === 3 ? 'h3' : 'h4';
  return (
    <article className={wide ? 'card-soft grid items-center gap-x-8 p-4 min-[700px]:col-span-2 min-[700px]:grid-cols-2' : 'card-soft p-4'}>
      <WorkPicture work={work} />
      <div className={wide ? 'px-2 pb-2 pt-6 min-[700px]:pt-0' : 'px-2 pb-2 pt-6'}>
        <Title className="heading-6">{work.title}</Title>
        {work.client_name && <p className="mt-1 text-small text-muted">{work.client_name}</p>}
        {work.description && <p className="mt-3 max-w-[48ch] text-text">{work.description}</p>}
        {work.link && (
          <a href={work.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-action-text underline underline-offset-4 hover:decoration-2">
            Visit the live site
          </a>
        )}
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
              <Group className={headingLevel === 2 ? 'heading-2' : 'font-display text-2xl lg:text-3xl font-semibold leading-tight tracking-[-0.025em]'}>
                {GROUPS[type].title}
              </Group>
              <p className="max-w-[44ch] text-muted">{GROUPS[type].note}</p>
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
