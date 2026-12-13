import Link from 'next/link';
import type { Work } from '@/types/database';
import ProjectPreview from '@/components/work/ProjectPreview';
import WorkPicture, { hasWorkImage } from '@/components/work/WorkPicture';

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www\./, ''); } catch { return ''; }
};

export default function ProjectCard({ work, index }: { work: Work; index: number }) {
  const n = String(index + 1).padStart(2, '0');
  const host = work.link ? hostOf(work.link) : '';
  const client = work.work_type === 'client';
  return (
    <article id={'project-' + work.id} className="bento-surface flex h-full min-w-0 flex-col justify-between rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-7">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-4 w-px bg-white/20" />
            <span className="text-xs text-muted">✦</span>
            <span className="pill-label">{client ? 'Client work' : 'Our own projects'}</span>
          </div>
          <span className="mono-label text-micro text-muted">{n}</span>
        </div>

        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-text sm:text-3xl">{work.title}</h3>
        {work.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{work.description}</p>}

        {!hasWorkImage(work) && client && host === 'reelsxpress.com' && <ProjectPreview />}
        {hasWorkImage(work) && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-ground">
            <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-surface-2 px-3 py-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              {host && <span className="ml-2 truncate font-mono text-micro text-muted">{host}</span>}
            </div>
            <WorkPicture work={work} />
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-white/[0.08] pt-4">
        {work.link ? (
          <a
            href={work.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-dashed border-white/25 bg-[#18181c] px-3 text-xs font-medium text-text transition-colors hover:border-white/50"
          >
            Visit {host || 'live site'} <span aria-hidden="true">↗</span>
          </a>
        ) : <span className="text-xs text-muted">{work.client_name}</span>}
        <Link href="/works" className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-muted hover:text-text">
          View all work ↗
        </Link>
      </div>
    </article>
  );
}
