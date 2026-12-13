import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { LinkListCard } from '@/components/blocks/Scrap';

import Breadcrumbs from '@/components/blocks/Breadcrumbs';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import TableOfContents from '@/components/blocks/TableOfContents';
import portrait from '@/assets/img/hero/rahul-avatar.webp';

export type ArticleSection = {
  title?: string;
  body?: string[];
  bullets?: string[];
  links?: { title: string; path: string }[];
  image?: { src: StaticImageData; alt: string };
  quote?: string;
  bodyAfter?: string[];
};

export type ArticleData = {
  title: string;
  label: string;
  intro?: string;
  lede?: string[];
  crumbs: { name: string; href?: string }[];
  byline?: boolean;
  publishedAt?: string;
  updatedAt?: string;
  heroImage?: StaticImageData;
  sections: ArticleSection[];
  tags?: string[];
  relatedService?: { title: string; path: string };
  related?: { title: string; path: string; note?: string }[];
  relatedTitle?: string;
  previous?: { title: string; path: string };
  next?: { title: string; path: string };
  cta?: { title?: string; body?: string; label?: string; href: string };
  /** Short pages (policies) read better without a contents list. */
  toc?: boolean;
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function formatDate(iso?: string) {
  if (!iso) return undefined;
  const d = new Date(iso + 'T00:00:00Z');
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

function readingMinutes(a: ArticleData) {
  const text = [a.intro, ...(a.lede ?? []), ...a.sections.flatMap((s) => [...(s.body ?? []), ...(s.bullets ?? []), ...(s.bodyAfter ?? []), s.quote ?? ''])].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

// Index card link (design B): white card, yellow edge, turns note yellow on hover.
const cardLink = 'block border-l-4 border-yellow bg-surface px-6 py-4 font-semibold text-text shadow-card transition-colors hover:bg-note';

/** Reading layout for guides, blog posts and policies: breadcrumbs, title, contents, body, related, enquiry step. */
export default function ArticleView({ article }: { article: ArticleData }) {
  const toc = article.sections.filter((s) => s.title).map((s) => ({ id: slugify(s.title!), title: s.title! }));
  const showToc = (article.toc ?? true) && toc.length > 2;
  const published = formatDate(article.publishedAt);
  const updated = formatDate(article.updatedAt);

  return (
    <article>
      <header className="pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div className="site-wrap">
          <Breadcrumbs crumbs={article.crumbs} />
          <p className="pill-label">{article.label}</p>
          <h1 className="mt-4 max-w-[24ch] text-4xl lg:text-6xl leading-[1.04]">{article.title}</h1>
          <svg aria-hidden="true" viewBox="0 0 220 14" className="draw mt-3 block h-3.5 w-[180px] sm:w-[220px]"><path d="M3 9 Q50 2 105 8 T217 5" fill="none" stroke="#F06A3A" strokeWidth="3" strokeLinecap="round" /></svg>
          {article.intro && <p className="mt-6 max-w-[62ch] text-base lg:text-xl text-muted">{article.intro}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-small text-muted">
            {article.byline && (
              <Link href="/about/rahul-reddy-adelli" className="flex items-center gap-3 text-text hover:text-action-text">
                <Image src={portrait} alt="" width={32} height={32} className="size-9 rounded-full border-2 border-text object-cover" />
                Rahul Reddy Adelli
              </Link>
            )}
            {published && <span>Published <time dateTime={article.publishedAt}>{published}</time></span>}
            {updated && updated !== published && <span>Updated <time dateTime={article.updatedAt}>{updated}</time></span>}
            <span className="bg-note px-2 py-0.5 mono-label text-micro text-text">{readingMinutes(article)} min read</span>
          </div>
        </div>
      </header>

      {article.heroImage && (
        <div className="site-wrap">
          <Image src={article.heroImage} alt="" priority sizes="(max-width: 1240px) 100vw, 1240px" className="aspect-[40/21] w-full border-[10px] border-surface object-cover shadow-card" />
        </div>
      )}

      <div className="site-wrap pb-8 pt-4 lg:pb-20 lg:pt-6">
        <div className={showToc ? 'grid gap-8 lg:gap-16 min-[1101px]:grid-cols-[240px_minmax(0,720px)]' : 'mx-auto max-w-[760px]'}>
          {showToc && (
            <aside className="min-[1101px]:sticky min-[1101px]:top-[calc(var(--header-h)+24px)] min-[1101px]:self-start" aria-label="Contents">
              <details className="relative bg-surface p-4 shadow-card min-[1101px]:hidden">
                <span aria-hidden="true" className="tape -top-2.5 left-6 -rotate-3" />
                <summary className="flex min-h-11 cursor-pointer items-center mono-label text-xs text-text">On this page</summary>
                <TableOfContents items={toc} className="mt-3" />
              </details>
              <div className="relative -rotate-1 bg-surface px-3 pb-4 pt-5 shadow-card max-[1100px]:hidden">
                <span aria-hidden="true" className="tape -top-2.5 left-1/2 -ml-9 rotate-2" />
                <p className="mb-2 px-3 mono-label text-label text-text">On this page</p>
                <TableOfContents items={toc} />
              </div>
            </aside>
          )}

          <div className="min-w-0">
            {article.lede && <div className="prose-studio mb-10">{article.lede.map((p) => <p key={p}>{p}</p>)}</div>}
            <div className="prose-studio">
              {article.sections.map((s, i) => (
                <section key={(s.title ?? 'section') + i} aria-labelledby={s.title ? slugify(s.title) : undefined}>
                  {s.title && <h2 id={slugify(s.title)}>{s.title}</h2>}
                  {s.body?.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                  {s.image && (
                    <figure className="my-8">
                      <Image src={s.image.src} alt={s.image.alt} sizes="(max-width: 760px) 100vw, 720px" className="h-auto w-full" />
                    </figure>
                  )}
                  {s.bodyAfter?.map((p) => <p key={p}>{p}</p>)}
                  {s.quote && <blockquote><p>{s.quote}</p></blockquote>}
                  {s.links && s.links.length > 0 && (
                    <div className="not-prose mt-8">
                      <LinkListCard links={s.links.map((l) => ({ href: l.path, label: l.title }))} />
                    </div>
                  )}
                </section>
              ))}
            </div>

            {article.tags && article.tags.length > 0 && (
              <p className="mt-10 text-small text-muted">Topics: {article.tags.join(', ')}</p>
            )}

            {article.relatedService && (
              <p className="note relative mt-12 -rotate-1 p-6 text-text">
                <span aria-hidden="true" className="tape tape-blue -top-2.5 left-8 -rotate-3" />
                Need this for your business? <Link href={article.relatedService.path} className="font-semibold text-action-text underline underline-offset-4">See {article.relatedService.title}</Link>
              </p>
            )}
          </div>
        </div>
      </div>

      {article.related && article.related.length > 0 && (
        <section aria-labelledby="related-reading" className="section-tight">
          <div className="site-wrap">
            <h2 id="related-reading" className="tag-box lowercase">{article.relatedTitle ?? 'Related guides'}</h2>
            <LinkListCard className="mt-8 max-w-[760px] rotate-[0.4deg]" links={article.related.map((r) => ({ href: r.path, label: r.title, note: r.note }))} />
          </div>
        </section>
      )}

      {(article.previous || article.next) && (
        <nav aria-label="More articles" className="section-tight pt-0">
          <div className="site-wrap grid gap-3 min-[761px]:grid-cols-2">
            {article.previous && (
              <Link href={article.previous.path} className={cardLink}>
                <span className="block mono-label text-micro font-bold text-muted">← Previous</span>{article.previous.title}
              </Link>
            )}
            {article.next && (
              <Link href={article.next.path} className={`${cardLink} min-[761px]:col-start-2`}>
                <span className="block mono-label text-micro font-bold text-muted">Next →</span>{article.next.title}
              </Link>
            )}
          </div>
        </nav>
      )}

      <EnquiryStep href={article.cta?.href ?? '/contact'} title={article.cta?.title} body={article.cta?.body} label={article.cta?.label} />
    </article>
  );
}
