import Image from 'next/image';
import Link from 'next/link';

import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import { TextLink } from '@/components/blocks/ButtonLink';
import { blogCategories, blogPosts } from '@/data/BlogPostsData';
import { seoPages } from '@/data/SeoPagesData';
import { cn } from '@/lib/utils';
import { fillAt, tiltAt } from '@/components/blocks/Scrap';

type Result = { title: string; path: string; note?: string; kind: string };

type Props =
  | { mode: 'index' }
  | { mode: 'results'; query: string; categoryKey: string; heading: string; summary: string; results: Result[] };

const hubs = seoPages.filter((p) => p.kind === 'hub' && p.parent === '/blog');
const guidesOf = (hubPath: string) => seoPages.filter((p) => p.kind === 'guide' && p.parent === hubPath);
const tile = 'block border-l-4 border-yellow bg-surface p-6 shadow-card transition-colors hover:bg-note';

function SearchForm({ query = '' }: { query?: string }) {
  return (
    <form action="/blog" method="get" role="search" className="flex w-full max-w-[520px] items-center gap-2 border-2 border-text bg-surface p-1.5 pl-4">
      <label htmlFor="blog-q" className="sr-only">Search guides and articles</label>
      <input id="blog-q" type="search" name="q" defaultValue={query} maxLength={120} placeholder="Search: ads, budget, local search…" className="min-w-0 flex-1 bg-transparent text-base text-text placeholder:text-muted focus:outline-none" />
      <button type="submit" className="btn min-h-11 bg-action px-6 mono-label text-xs text-action-ink hover:bg-[#262626]">Search</button>
    </form>
  );
}

function CategoryLinks({ active }: { active?: string }) {
  const chip = 'zig inline-flex min-h-11 items-center px-6 mono-label text-[11px] transition-colors aria-[current=page]:bg-yellow aria-[current=page]:text-text';
  return (
    <nav aria-label="Article topics" className="flex flex-wrap gap-2">
      <Link href="/blog#articles" aria-current={!active ? 'page' : undefined} className={cn(chip, 'bg-surface-2 text-text hover:bg-sand')}>All</Link>
      {blogCategories.map((c) => (
        <Link key={c.key} href={`/blog?category=${encodeURIComponent(c.key)}`} aria-current={active === c.key ? 'page' : undefined} className={cn(chip, 'bg-surface-2 text-text hover:bg-sand')}>
          {c.label}
        </Link>
      ))}
    </nav>
  );
}

/** Guides and articles: search, topic collections, articles, the full index, and an enquiry step. */
export default function BlogIndexView(props: Props) {
  if (props.mode === 'results') {
    return (
      <>
        <PageHero
          crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides and articles', href: '/blog' }, { name: props.heading }]}
          title={props.heading}
          intro={<span role="status">{props.summary}</span>}
          actions={<SearchForm query={props.query} />}
          meta={<CategoryLinks active={props.categoryKey || undefined} />}
        />
        <section aria-label="Results" className="section pt-0">
          <div className="site-wrap">
            {props.results.length ? (
              <ul className="grid gap-2">
                {props.results.map((r) => (
                  <li key={r.path}>
                    <Link href={r.path} className={tile}>
                      <span className="mono-label text-[10px] text-muted">{r.kind}</span>
                      <span className="mt-1 block font-semibold text-text">{r.title}</span>
                      {r.note && <span className="mt-1 line-clamp-2 block text-sm text-muted">{r.note}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="note relative max-w-[560px] -rotate-1 p-8">
                <span aria-hidden="true" className="tape tape-blue -top-2.5 left-8 -rotate-3" />
                <h2 className="font-display text-2xl font-bold">No articles found</h2>
                <p className="mt-2 text-muted">Try another topic, or go back to all guides and articles.</p>
              </div>
            )}
            <div className="mt-8"><TextLink href="/blog">All guides and articles</TextLink></div>
          </div>
        </section>
        <EnquiryStep href="/contact?source=/blog" />
      </>
    );
  }

  const guideCount = seoPages.filter((p) => p.kind === 'guide').length;

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides and articles' }]}
        title="Guides for getting more customers"
        intro="Plain guides on ads, pages and getting found on Google. Examples explain a method; they are not client results."
        actions={<SearchForm />}
      />

      <section aria-labelledby="topics-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="topics-title" title="Guide collections" intro={`${guideCount} guides and checklists, grouped by topic.`} />
          <ul className="grid gap-7 min-[761px]:grid-cols-2 min-[1181px]:grid-cols-3">
            {hubs.map((h, i) => (
              <li key={h.path} style={{ rotate: tiltAt(i) }} className="lift">
                <Link href={h.path} className="block h-full bg-surface p-6 shadow-card transition-colors hover:bg-note" style={{ borderTop: `4px solid ${fillAt(i).bg}` }}>
                  <span className="block font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-text">{h.title}</span>
                  <span className="rule-dash mt-4 flex items-baseline justify-between pt-3"><span className="mono-label text-[11px]">{guidesOf(h.path).length} guides</span><span aria-hidden="true" className="hand text-lg text-[#C9481A]">open →</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="articles" aria-labelledby="articles-title" className="section scroll-mt-[calc(var(--header-h)+16px)]">
        <div className="site-wrap">
          <SectionHead id="articles-title" title="Articles" intro="Longer reads on websites, products and automation." />
          <div className="mb-8"><CategoryLinks /></div>
          <ul className="grid gap-8 min-[761px]:grid-cols-2 min-[1181px]:grid-cols-3">
            {blogPosts.map((p, i) => (
              <li key={p.slug} style={{ rotate: tiltAt(i) }}>
                <Link href={p.path} className="lift group/p relative flex h-full flex-col bg-surface p-3 pb-5 shadow-card">
                  <span aria-hidden="true" className={`tape ${i % 2 ? 'tape-blue' : ''} -top-2.5 left-1/2 -ml-9 -rotate-2`} />
                  {/* Covers are 1200x630: the box matches so the title text on them is never cropped. */}
                  <div className="relative aspect-[40/21] overflow-hidden bg-surface-2">
                    <Image src={p.cardImage} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1180px) 50vw, 33vw" className="object-cover" />
                  </div>
                  <span className="mt-4 px-1 mono-label text-[10px] text-muted">{p.categoryLabel}, {p.readTime}</span>
                  <span className="mt-1.5 px-1 font-display text-xl font-bold leading-snug text-text group-hover/p:text-action-text">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="all-guides" className="section">
        <div className="site-wrap grid gap-8 min-[961px]:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
          <div>
            <p className="tag-box">the full index</p>
            <h2 id="all-guides" className="mt-4 heading-2">Every guide</h2>
          </div>
          <div className="grid gap-2">
            {hubs.map((h, i) => (
              <details key={h.path} open={i === 0} className="bg-surface px-6 shadow-card" style={{ borderLeft: `4px solid ${fillAt(i).bg}` }}>
                <summary className="flex min-h-12 cursor-pointer items-center py-3 font-display text-lg font-bold text-text">{h.title} ({guidesOf(h.path).length})</summary>
                <ul className="grid gap-x-8 gap-y-2 pb-6 text-sm min-[641px]:grid-cols-2">
                  {guidesOf(h.path).map((g) => <li key={g.path}><Link href={g.path} className="text-muted hover:text-action-text">{g.title}</Link></li>)}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <EnquiryStep href="/contact?source=/blog" />
    </>
  );
}
