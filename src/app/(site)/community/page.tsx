import Link from 'next/link';
import SiteOpening from '@/components/site/SiteOpening';
import { Suspense } from 'react';
import Study from '@/components/community/Study';
import { Brief, Directory, Learn, Tool } from '@/components/community/BuilderKit';
import Playground from '@/components/community/Playground';
import TabHint from '@/components/community/TabHint';
import { extras, notes, quick, tools } from '@/components/community/library';
import Feed from '@/components/community/Feed';
import Composer from '@/components/community/Composer';
import { Post } from '@/components/community/Sketch';
import { builderCalendar, entries, leaders, lessons, localCommunity, updates } from '@/lib/communityStore';
import { googleReady, signedIn } from '@/lib/wallIdentity';
import { getDb } from '@/lib/db';
import { topics } from '@/lib/community';
import { buildCanonicalUrl, buildOpenGraph, buildSeoImage, buildTwitterCard } from '@/data/siteConfig';
import './community.css';

const pages = {
  discover: ['Free web design lessons, tools and challenges | ReddyStack Builders', 'Read developer updates, discover free tools and take a weekly build challenge. Share what you learn with other designers, developers and founders.'],
  learn: ['Web development lessons and build challenges | ReddyStack', 'Practise web design, coding and model testing through short lessons, hands-on projects and notes from building ReddyStack. Track progress in your browser.'],
  stack: ['Free developer tools and design playground | ReddyStack', 'Find tools for design, automation and web development. Check colour contrast, create a CSS gradient or preview a search result in your browser.'],
  wall: ['Builder wall | ReddyStack', 'Share a sketch, explain a project or read what other builders learned. Guests can contribute without an account.'],
  leaders: ['Wall contributors | ReddyStack', 'Browse recent contributors and explore their published work on the ReddyStack Builders wall.'],
};

type Params = {searchParams: Promise<Record<string,string | undefined>>};

export async function generateMetadata({searchParams}: Params) {
  const {view} = await searchParams;
  const key = view === 'learn' || view === 'stack' || view === 'wall' || view === 'leaders' ? view : 'discover';
  const [title,description] = pages[key];
  const card = buildSeoImage('/assets/img/social/reddystack-builders.png', 'ReddyStack Builders — Free lessons, tools and weekly challenges.');
  const url = buildCanonicalUrl('/community' + (key === 'discover' ? '' : '?view=' + key));
  return {
    title, description, keywords: ['ReddyStack Builders', 'web development lessons', 'design tools', 'build challenges'], alternates: {canonical: url},
    openGraph: buildOpenGraph({title,description,url,images:[card]}),
    twitter: buildTwitterCard({title,description,images:[card]}),
    ...(key === 'wall' || key === 'leaders' ? {robots:{index:false,follow:true,googleBot:{index:false,follow:true}}} : {}),
  };
}

const links = [
  ['Discover', '/community'],
  ['Learn', '/community?view=learn'],
  ['Tools', '/community?view=stack'],
  ['Wall', '/community?view=wall'],
];
// One sentence per tab, so each says what lives there and nothing else does.
const purpose = [
  '',
  'Five-minute lessons, step-by-step paths, build challenges and Rahul’s notes.',
  'Free tools for design, development and automation, plus a playground that runs in your browser.',
  'Share a sketch or one thing you learned. Guests can post without an account.',
];
const unavailable = <p role="status">This section is temporarily unavailable. Please try again later.</p>;

async function News() {
  const {news,asOf}=await updates();
  return <Feed news={news.filter(item=>item.date<=asOf)} asOf={asOf}/>;
}

async function Showcase() {
  const posts=await entries(0);
  return <section className="bk-section">
    <div className="bk-row"><h2>From the wall</h2><Link href="/community?view=wall">Visit wall ↗</Link></div>
    {!posts ? unavailable : posts.length ?
      <div className="bk-grid mt-5">{posts.slice(0,3).map(entry=><Post key={entry.id} entry={entry} local={localCommunity}/>)}</div> :
      <p className="bk-copy">What did you build this week? <Link className="underline" href="/community?view=wall#post">Share the first sketch or note.</Link></p>}
  </section>;
}

async function Practice({learn=false}:{learn?:boolean}) {
  const items=[...(await lessons() ?? []),...extras];
  const {day,week}=builderCalendar();
  if(learn) return <Learn lessons={items} day={day} week={week}/>;
  return <aside className="grid min-w-0 content-start gap-4">
    <Tool item={tools[day%tools.length]} featured/>
    <div className="bk-tile"><Brief item={items[week%items.length]} weekly/></div>
    <Link prefetch={false} className="bk-tile bk-shortcut" href="/community?view=learn"><span className="bk-kicker">Learn in five minutes</span><strong>{quick[day%quick.length][0]} ↗</strong></Link>
  </aside>;
}

function Discover() {
  return <>
    <section className="club-feature">
      <div className="relative z-10">
        <span className="bk-kicker">ReddyStack Builders</span>
        <h2>Learn by building.<br/><span className="text-muted">Share your work.</span></h2>
        <p className="bk-copy max-w-[39ch]">Try a five-minute lesson, explore free tools or post a sketch on the Wall. Catch up on this week’s developer news below.</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:mt-6 sm:gap-x-5 sm:text-sm">
          <Link prefetch={false} className="club-button" href="/community?view=learn">Start learning ↗</Link>
          <Link prefetch={false} className="py-3 hover:underline" href="/community?view=stack">Explore tools →</Link>
        </div>
      </div>
      <Study/>
    </section>
    <Link prefetch={false} href="/community?view=learn#notes" className="bk-row group mt-5 border-b border-white/10 pb-5">
      <span className="bk-kicker">Build Notes by Rahul</span>
      <span className="text-sm font-semibold group-hover:underline">{notes[0][0]} &rarr;</span>
    </Link>
    <div className="bk-section grid gap-7 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
      <Suspense fallback={<p role="status">Checking publisher feeds…</p>}><News/></Suspense>
      <Suspense fallback={<p>Loading this week’s challenge…</p>}><Practice/></Suspense>
    </div>
    <section className="bk-section">
      <h2>Rahul&rsquo;s picks</h2>
      <div className="bk-grid mt-5">
        <Link prefetch={false} className="bk-tile bk-shortcut" href="/community?view=stack#playground"><span className="bk-kicker">In Tools</span><strong>Check a colour pair</strong><p className="bk-copy">Test the text on your primary button before you ship.</p></Link>
        <Link prefetch={false} className="bk-tile bk-shortcut" href="/community?view=learn#challenges"><span className="bk-kicker">In Learn</span><strong>Build after work</strong><p className="bk-copy">Try a brief small enough to finish in one sitting.</p></Link>
        <a className="bk-tile bk-shortcut" href="https://pagespeed.web.dev/" target="_blank" rel="noreferrer"><span className="bk-kicker">Performance</span><strong>PageSpeed Insights ↗</strong><p className="bk-copy">Compare one page before and after optimising its largest image.</p></a>
      </div>
    </section>
    <Suspense fallback={null}><Showcase/></Suspense>
  </>;
}

function Stack() {
  return <>
    <nav className="bk-row text-sm" aria-label="Tools shortcuts"><a className="py-3" href="#directory">Browse tools ↓</a><a className="py-3" href="#playground">Open playground ↓</a></nav>
    <Directory/>
    <Playground/>
  </>;
}

async function Wall({page, topic, by, failed}: {page: number; topic?: string; by?: string; failed:boolean}) {
  const profile = by && /^[a-f0-9]{20}$/.test(by) ? by : '';
  const path = '/community?view=wall' + (profile ? '&by=' + profile : '');
  const posts = await entries(page,profile);
  const user = googleReady && !profile && await signedIn(await getDb());
  if (!posts) return unavailable;
  return <>
    {failed && <p role="alert">Sign-in failed. You can continue as a guest.</p>}
    {!profile && <div className="bk-row mb-4 text-sm">
      <Link href="/community?view=leaders">Top contributors ↗</Link>
      {googleReady && <>
      {user ? <form method="post" action="/api/community/account"><button>Sign out</button></form> :
        <a href="/api/community/account?start=1" className="underline underline-offset-4">Sign in with Google to sync future points</a>}</>}
    </div>}
    {profile || page ? <Link href="/community?view=wall" className="text-sm text-muted">← Back to the wall</Link> :
    <Composer screening={!!process.env.OPENAI_API_KEY} local={localCommunity} topic={topics.find(t => t === topic) ?? 'Design'} />}
    <h2 className="mt-10 text-2xl font-semibold">{profile ? posts[0]?.name || 'Contributor' : 'From the community'}</h2>
    <div className="mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {posts.slice(0,12).map(entry => <Post key={entry.id} entry={entry} local={localCommunity} />)}
    </div>
    {!posts.length && <p className="text-muted">{page ? 'No older posts.' : 'No published work yet. Share a sketch or one thing you learned today.'}</p>}
    <div className="mt-5 flex gap-5">
      {page > 0 && <Link href={path + '&page=' + (page-1)}>← Newer posts</Link>}
      {posts.length > 12 && <Link href={path + '&page=' + (page+1)}>Older posts →</Link>}
    </div>
  </>;
}

async function Ranking({month}: {month: boolean}) {
  const rows = await leaders(month);
  if (!rows) return unavailable;
  return <section className="card-soft p-5 sm:p-8">
    <Link className="mb-5 inline-block text-sm text-muted" href="/community?view=wall">← Back to wall</Link>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-semibold">Top contributors</h2>
      <div className="club-filters">
        <Link aria-current={month ? 'page' : undefined} href="/community?view=leaders">30 days</Link>
        <Link aria-current={!month ? 'page' : undefined} href="/community?view=leaders&period=all">All time</Link>
      </div>
    </div>
    <p className="mt-3 max-w-prose text-sm text-muted">One point per approved wall post. Guest points stay in the same browser. Your latest approved alias appears here. Ties share a rank.</p>
    {rows.length ? <table className="mt-8 w-full text-left">
      <thead className="text-xs text-muted"><tr><th>Rank</th><th>Contributor</th><th className="text-right">Points</th></tr></thead>
      <tbody>{rows.map((r,i) => <tr key={i} className="border-b border-white/10">
        <td className="py-5 tabular-nums">{r.place}</td><td className="break-all pr-3 font-semibold"><Link href={'/community?view=wall&by='+r.profile} className="hover:underline">{r.name}</Link>{!!r.trusted && <span title="Trusted contributor" aria-label="Trusted contributor"> ✦</span>}</td><td className="text-right tabular-nums">{r.total}</td>
      </tr>)}</tbody>
    </table> : <div className="mt-8 rounded-2xl border border-dashed border-white/20 px-5 py-12 text-center">
      <p className="hand text-4xl">The first spot is open.</p>
      <Link href="/community?view=wall" className="club-button mt-6">Share your work ↗</Link>
    </div>}
  </section>;
}

export default async function Community({searchParams}: Params) {
  const params = await searchParams;
  const view=params.view;
  const active=view==='leaders'?'wall':view;
  const index=active==='learn'?1:active==='stack'?2:active==='wall'?3:0;
  const page = /^\d{1,4}$/.test(params.page ?? '') ? Number(params.page) : 0;
  return <div className={index === 0 ? "club site-wrap club-discover" : "club site-wrap"}>
    {index === 0 && <SiteOpening current="Builders" />}
    <header className="bk-head">
      <h1>Builders<span className="sr-only"> · {links[index][0]}</span></h1>
      <nav className="club-nav" aria-label="Builders">
        {links.map(([label,href],i) => <Link key={href} href={href} prefetch={false} aria-current={index===i ? 'page' : undefined}>{label}<TabHint/></Link>)}
      </nav>
    </header>
    {purpose[index] && view!=='leaders' && <p className="bk-copy -mt-2 mb-6 sm:-mt-4">{purpose[index]}</p>}
    {/* No view-wide fallback: the view must arrive in the first HTML, not swapped in later (it held LCP back). */}
    <div id={view==='wall' && !page && !params.by ? 'post' : undefined} className="scroll-mt-24">
      {view==='wall' ? <Wall by={params.by} failed={params.login === 'failed'} page={page} topic={params.topic} /> :
        view==='leaders' ? <Ranking month={params.period !== 'all'} /> :
        view==='stack' ? <Stack/> : view==='learn' ? <Practice learn/> : <Discover/>}
    </div>
  </div>;
}
