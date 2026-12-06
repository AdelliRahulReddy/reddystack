import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';
import { projectBadge } from './projectBadge';

export type ProjectCardData = {
  slug: string;
  path: string;
  title: string;
  category: string;
  year: number;
  client: string;
  role: string;
  summary: string;
  image: StaticImageData | { src: string; width: number; height: number };
};

/** Portfolio card: picture, badge saying whether it is personal/demo work, title and type of build. */
export default function ProjectCard({
  project,
  className,
  sizes = '(max-width: 860px) 100vw, 50vw',
  priority = false,
}: {
  project: ProjectCardData;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Link href={project.path} className={cn('lift group/card relative block bg-surface p-3 pb-5 shadow-card sm:p-4 sm:pb-6', className)}>
      <span aria-hidden="true" className="tape -top-2.5 left-1/2 -ml-9 -rotate-2" />
      <div className="relative aspect-[3/2] overflow-hidden bg-surface-2">
        <Image src={project.image} alt={`${project.title}: ${project.summary}`} fill sizes={sizes} priority={priority} className="object-cover" />
        <span className="absolute left-3 top-3 bg-text px-3 py-1 mono-label text-[10px] text-ground">{projectBadge(project)}</span>
      </div>
      <div className="px-1 pt-4">
        <h3 className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] group-hover/card:text-action-text">{project.title}</h3>
        <p className="mt-1 mono-label text-[11px] text-muted">{project.category}</p>
      </div>
    </Link>
  );
}
