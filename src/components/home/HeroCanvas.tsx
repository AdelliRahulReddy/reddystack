'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import LineIcon from '@/components/blocks/LineIcon';
import s from './HeroCanvas.module.css';

const steps = ['We build your website', 'We run your ads', 'We rank you on Google', 'Enquiries reach you'];
const LAST = steps.length - 1;

/** Card positions: phones (m*) and from 1024px (d*), as % of the canvas. */
const at = (ml: string, mt: string, mw: string, dl: string, dt: string, dw: string, z = '0px') =>
  ({ '--ml': ml, '--mt': mt, '--mw': mw, '--dl': dl, '--dt': dt, '--dw': dw, '--z': z }) as CSSProperties;

/**
 * Homepage hero as a growth canvas. The client's website sits in a tilted
 * browser; their ad, a search ranking and an enquiry inbox float around it,
 * joined by lines that flow into the inbox. Desktop: the hero pins and scroll
 * moves the camera and adds one piece per step (GSAP ScrollTrigger, loaded on
 * demand). Phones: the steps play on a loop while on screen. Reduced motion or
 * no JavaScript: the finished canvas, still. The text column (children) is
 * server-rendered and never animates. Everything on the canvas is an example.
 */
export default function HeroCanvas({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const jump = useRef<((i: number) => void) | null>(null);
  const [beat, setBeat] = useState(LAST);
  const [geo, setGeo] = useState<{ w: number; h: number; d: Record<string, string> } | null>(null);

  // Lines are measured from the cards' layout boxes (offsets ignore the 3D
  // tilt, and cards sit on the canvas plane), so they always join up.
  useEffect(() => {
    const canvas = root.current?.querySelector<HTMLElement>('[data-canvas]');
    if (!canvas) return;
    const box = (k: string) => {
      const c = canvas.querySelector<HTMLElement>(`[data-card="${k}"]`)!;
      return { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight };
    };
    const curve = (x1: number, y1: number, x2: number, y2: number, vertical: boolean) =>
      vertical
        ? `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`
        : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
    const measure = () => {
      const site = box('site'), ads = box('ads'), seo = box('seo'), inbox = box('inbox');
      const wide = canvas.offsetWidth > canvas.offsetHeight;
      setGeo({
        w: canvas.offsetWidth,
        h: canvas.offsetHeight,
        d: {
          ads: wide
            ? curve(ads.x + ads.w / 2, ads.y + ads.h, inbox.x + inbox.w - 24, inbox.y, true)
            : curve(ads.x + ads.w / 2, ads.y + ads.h, inbox.x + inbox.w * 0.75, inbox.y, true),
          seo: wide
            ? curve(seo.x + seo.w, seo.y + seo.h * 0.6, inbox.x, inbox.y + inbox.h * 0.45, false)
            : curve(seo.x + seo.w * 0.4, seo.y + seo.h, inbox.x + inbox.w * 0.2, inbox.y, true),
          site: curve(site.x + site.w * (wide ? 0.55 : 0.3), site.y + site.h, inbox.x + inbox.w * (wide ? 0.35 : 0.45), inbox.y, true),
        },
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let revert = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ease = 'power3.out';

      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        const canvas = q('[data-canvas]')[0];
        const card = (k: string) => q(`[data-card="${k}"]`);
        const mm = gsap.matchMedia();

        mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023px)' }, (c) => {
          const desk = Boolean(c.conditions?.desk);
          const hold = desk ? 0.6 : 1.3;
          const build = q('[data-build]');

          gsap.set([card('ads'), card('seo'), card('inbox')], { autoAlpha: 0, y: 40 });
          gsap.set(q('[data-line] .' + s.base), { strokeDasharray: '1 1', strokeDashoffset: 1 });
          gsap.set(q('[data-line] .' + s.flow), { autoAlpha: 0 });
          gsap.set(q('[data-note]'), { autoAlpha: 0, x: 16 });
          gsap.set(build, { autoAlpha: 0, y: 12 });
          gsap.set(canvas, { rotationX: desk ? 22 : 14, rotationY: desk ? -26 : -14, scale: desk ? 1.12 : 1, transformOrigin: '45% 30%' });

          // The website builds itself on load, so the first screen is never empty.
          gsap.to(build, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.6, ease, delay: 0.3 });

          const tl = gsap.timeline({
            defaults: { ease, duration: 0.8 },
            ...(desk
              ? { scrollTrigger: { trigger: el, pin: true, start: 'top top', end: '+=240%', scrub: 0.8, anticipatePin: 1 } }
              : { repeat: -1, repeatDelay: 0.8, paused: true }),
          });
          const draw = (k: string, pos: string) => {
            tl.to(q(`[data-line="${k}"] .${s.base}`), { strokeDashoffset: 0, duration: 0.6, ease: 'none' }, pos)
              .to(q(`[data-line="${k}"] .${s.flow}`), { autoAlpha: 1, duration: 0.3 }, `${pos}+=0.5`);
          };

          // Beat 1: the website, seen up close.
          tl.addLabel('b0').to(canvas, { rotationX: desk ? 16 : 12, rotationY: desk ? -20 : -12, duration: 1 }, 'b0').to({}, { duration: hold });
          // Beat 2: the ad arrives, and starts sending people.
          tl.addLabel('b1').to(card('ads'), { autoAlpha: 1, y: 0, duration: 0.7 }, 'b1');
          draw('ads', 'b1+=0.5');
          tl.to(canvas, { rotationY: desk ? -15 : -10, scale: desk ? 1.06 : 1, duration: 1 }, 'b1').to({}, { duration: hold });
          // Beat 3: the search ranking.
          tl.addLabel('b2').to(card('seo'), { autoAlpha: 1, y: 0, duration: 0.7 }, 'b2');
          draw('seo', 'b2+=0.5');
          tl.to(canvas, { rotationX: desk ? 11 : 9, rotationY: desk ? -11 : -9, duration: 1 }, 'b2').to({}, { duration: hold });
          // Beat 4: everything flows into the inbox.
          tl.addLabel('b3').to(card('inbox'), { autoAlpha: 1, y: 0, duration: 0.7 }, 'b3');
          draw('site', 'b3+=0.3');
          tl.to(q('[data-note]'), { autoAlpha: 1, x: 0, stagger: 0.25, duration: 0.45 }, 'b3+=0.6')
            .to(canvas, { rotationX: 8, rotationY: -10, scale: 1, duration: 1 }, 'b3')
            .to({}, { duration: desk ? 0.4 : 2.4 });

          const marks = ['b0', 'b1', 'b2', 'b3'].map((l) => tl.labels[l]);
          tl.eventCallback('onUpdate', () => {
            const t = tl.time();
            let i = 0;
            marks.forEach((m, k) => { if (t >= m) i = k; });
            setBeat((b) => (b === i ? b : i));
          });
          setBeat(0);

          if (desk) {
            const st = tl.scrollTrigger!;
            jump.current = (i) => window.scrollTo({ top: st.start + (st.end - st.start) * ((marks[i] + 1.2) / tl.duration()), behavior: 'smooth' });
            return undefined;
          }
          jump.current = (i) => tl.seek(`b${i}`).play();
          const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.2 });
          io.observe(canvas);
          return () => io.disconnect();
        });
      }, el);

      revert = () => ctx.revert();
      document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    })();

    return () => {
      cancelled = true;
      jump.current = null;
      revert();
    };
  }, []);

  const go = (i: number) => (jump.current ? jump.current(i) : setBeat(i));

  return (
    // React owns this wrapper; GSAP's pin spacer wraps the section inside it, so
    // React can still remove the hero cleanly on client-side navigation.
    <div className="-mt-[calc(env(safe-area-inset-top,0px)+72px)]">
      <section ref={root} aria-labelledby="home-title" className="px-2 pt-2">
        <div className="band-dark relative isolate overflow-hidden rounded-3xl bg-[#141218] min-[1024px]:h-[calc(100svh-16px)] min-[1024px]:min-h-[620px]">
          <div className="site-wrap grid h-full gap-x-10 gap-y-10 pb-10 pt-[calc(env(safe-area-inset-top,0px)+112px)] [grid-template-areas:'text'_'canvas'_'steps'] min-[1024px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1024px]:grid-rows-[1fr_auto] min-[1024px]:gap-y-4 min-[1024px]:pb-5 min-[1024px]:pt-[calc(env(safe-area-inset-top,0px)+80px)] min-[1024px]:[grid-template-areas:'text_canvas'_'text_steps']">
            <div className="min-w-0 self-center [grid-area:text]">{children}</div>

            <div className="min-w-0 self-center [grid-area:canvas]">
              <div className={`${s.stage} mx-auto w-full min-[1024px]:w-[min(100%,calc((100svh-200px)*4/3))]`}>
                <div aria-hidden="true" className={s.glow} />
                <figure aria-label="Example: we build your website, run your ads and rank you on Google, and every enquiry flows to you." className="m-0">
                  <div data-canvas className={s.canvas} aria-hidden="true">
                    <svg className={s.lines} viewBox={`0 0 ${geo?.w ?? 100} ${geo?.h ?? 100}`}>
                      {(['ads', 'seo', 'site'] as const).map((k) => (
                        <g key={k} data-line={k}>
                          {geo && <path pathLength={1} className={s.base} d={geo.d[k]} />}
                          {geo && <path pathLength={1} className={s.flow} d={geo.d[k]} />}
                        </g>
                      ))}
                    </svg>

                    <span className="absolute left-0 top-0 z-10 rounded-full bg-white px-[0.8em] py-[0.25em] text-[0.85em] font-bold text-[#1f1d24] min-[1024px]:left-auto min-[1024px]:right-[2%] min-[1024px]:top-[-2%]">Example</span>
                    <BrowserCard />
                    <AdCard />
                    <SearchCard />
                    <InboxCard />
                  </div>
                </figure>
              </div>
            </div>

              <ol className="grid grid-cols-4 gap-2 [grid-area:steps]">
                {steps.map((step, i) => (
                  <li key={step}>
                    <button
                      id={`story-step-${i}`}
                      type="button"
                      onClick={() => go(i)}
                      aria-current={beat === i ? 'step' : undefined}
                      className={`w-full rounded-xl px-2 pb-1.5 pt-2.5 text-left transition-colors duration-300 hover:bg-white/5 ${beat === i ? 'text-white' : 'text-[#8f889c]'}`}
                    >
                      <span className="block h-0.5 overflow-hidden rounded-full bg-white/10">
                        <span className={`block h-full bg-highlight transition-transform duration-500 ease-studio ${beat >= i ? 'translate-x-0' : '-translate-x-full'}`} />
                      </span>
                      <span className="mt-2 block caption-4"><span className="mr-1 tabular-nums opacity-60">0{i + 1}</span>{step}</span>
                    </button>
                  </li>
                ))}
              </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

function BrowserCard() {
  return (
    <div data-card="site" className={`${s.card} overflow-visible`} style={at('3%', '6%', '82%', '14%', '7%', '60%')}>
      <span className={s.tag}>Website</span>
      <div className="flex items-center gap-[0.6em] rounded-t-[1.1em] border-b border-[#ECE8F2] bg-[#F7F5FA] px-[0.9em] py-[0.6em]">
        <span className="flex gap-[0.35em]">{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} className="size-[0.65em] rounded-full" style={{ background: c }} />)}</span>
        <span className="mx-auto flex items-center gap-[0.4em] rounded-full bg-white px-[1.2em] py-[0.2em] text-[0.8em] text-[#6b6575] shadow-[0_0_0_1px_#ECE8F2]"><LineIcon name="check" className="size-[1em] text-[#3ccf6e]" />smiledental.in</span>
      </div>
      <div className="px-[1.4em] pb-[1.4em] pt-[1em]">
        <div data-build className="flex items-center justify-between text-[0.85em]">
          <span className="flex items-center gap-[0.4em] font-bold"><span className="size-[1.1em] rounded-[0.3em] bg-[#7B4DF0]" />Smile Dental</span>
          <span className="hidden gap-[1.4em] text-[#6b6575] min-[1024px]:flex"><span>Treatments</span><span>Prices</span><span>Reviews</span></span>
          <span className="rounded-full bg-[#141218] px-[0.9em] py-[0.3em] text-white">Book</span>
        </div>
        <div className="mt-[1.2em] grid grid-cols-[1.2fr_1fr] gap-[1.2em]">
          <div>
            <p data-build className="inline-flex rounded-full bg-[#ECE6FF] px-[0.7em] py-[0.15em] text-[0.7em] font-semibold text-[#6C3FE6]">Kukatpally, Hyderabad</p>
            <p data-build className="mt-[0.4em] text-[2em] font-bold leading-[1.05] tracking-tight">Gentle dental care, near you</p>
            <p data-build className="mt-[0.5em] text-[0.8em] text-[#5c5666]">Same day visits and clear prices.</p>
            <div data-build className="mt-[0.9em] flex gap-[0.5em] text-[0.8em] font-semibold">
              <span className="flex items-center gap-[0.35em] rounded-[0.6em] bg-[#7B4DF0] px-[0.9em] py-[0.55em] text-white"><LineIcon name="whatsapp" className="size-[1.15em]" />WhatsApp</span>
              <span className="flex items-center gap-[0.35em] rounded-[0.6em] px-[0.9em] py-[0.55em] shadow-[0_0_0_1px_#E5DFF0]"><LineIcon name="phone" className="size-[1.15em]" />Call</span>
            </div>
          </div>
          <div data-build className="relative overflow-hidden rounded-[0.9em] bg-[#7B4DF0] p-[1em] text-white">
            <p className="text-[0.7em] text-white/75">This week</p>
            <p className="text-[1.3em] font-bold leading-tight">Free check-up</p>
            <span className="absolute bottom-[0.9em] left-[1em] rounded-full bg-[#C8F56A] px-[0.7em] py-[0.15em] text-[0.7em] font-semibold text-[#141218]">Book in 30 seconds</span>
            <span className="absolute -bottom-[1.5em] -right-[1.5em] size-[5em] rounded-full border-[0.8em] border-white/15" />
          </div>
        </div>
        <div data-build className="mt-[1em] grid grid-cols-3 gap-[0.5em] text-[0.72em]">
          {['Check-ups', 'Braces', 'Root canal'].map((t) => (
            <span key={t} className="flex items-center justify-between rounded-[0.6em] bg-[#F7F5FA] px-[0.8em] py-[0.6em]">{t}<LineIcon name="arrowRight" className="size-[1em] text-[#6C3FE6]" /></span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdCard() {
  return (
    <div data-card="ads" className={s.card} style={at('56%', '37%', '42%', '74%', '3%', '25%')}>
      <span className={s.tag}>Ads</span>
      <div className="flex items-center gap-[0.5em] p-[0.7em]">
        <span className="grid size-[2em] place-items-center rounded-full bg-[#7B4DF0] text-[0.75em] font-bold text-white">SD</span>
        <span className="leading-tight"><span className="block text-[0.78em] font-semibold">Smile Dental Studio</span><span className="block text-[0.65em] text-[#6b6575]">Sponsored</span></span>
        <LineIcon name="instagram" className="ml-auto size-[1.2em] text-[#6b6575]" />
      </div>
      <div className="relative aspect-[4/3] bg-[#7B4DF0] px-[0.9em] pt-[0.8em] text-white">
        <p className="text-[1.45em] font-bold leading-[1.02] tracking-tight">Free check-up</p>
        <p className="text-[1.45em] font-bold leading-[1.02] tracking-tight text-[#C8F56A]">this week</p>
        <span className="absolute bottom-[0.7em] right-[0.7em] grid size-[3em] rotate-12 place-items-center rounded-full bg-[#C8F56A] text-[0.75em] font-bold text-[#141218]">₹0</span>
      </div>
      <div className="flex items-center justify-between rounded-b-[1.1em] px-[0.8em] py-[0.6em] text-[0.78em] font-semibold text-[#6C3FE6]">Send message<LineIcon name="arrowRight" className="size-[1.1em]" /></div>
    </div>
  );
}

function SearchCard() {
  return (
    <div data-card="seo" className={`${s.card} p-[0.8em]`} style={at('0%', '58%', '50%', '0%', '50%', '31%')}>
      <span className={s.tag}>SEO</span>
      <div className="flex items-center gap-[0.5em] rounded-full bg-[#F1EEF6] px-[0.8em] py-[0.5em] text-[0.78em]"><LineIcon name="search" className="size-[1.1em] text-[#6b6575]" />dentist near me</div>
      <div className="mt-[0.6em] rounded-[0.7em] bg-[#ECE6FF] p-[0.6em] shadow-[0_0_0_1.5px_#7B4DF0]">
        <div className="flex items-center justify-between gap-[0.4em]"><span className="text-[0.8em] font-semibold">Smile Dental Studio</span><span className="rounded-full bg-[#C8F56A] px-[0.55em] text-[0.6em] font-bold">Top result</span></div>
        <p className="text-[0.65em] text-[#6b6575]">smiledental.in · Open till 9 pm</p>
      </div>
      {['City Care Dental', 'Bright Teeth Clinic'].map((n) => (
        <div key={n} className="mt-[0.4em] rounded-[0.7em] bg-[#F7F5FA] px-[0.6em] py-[0.45em] text-[0.72em] text-[#6b6575]">{n}</div>
      ))}
    </div>
  );
}

function InboxCard() {
  const notes: { icon: 'whatsapp' | 'phone' | 'form'; who: string; text: string; from: string }[] = [
    { icon: 'whatsapp', who: 'Priya', text: 'Is the check-up free this week?', from: 'Instagram ad' },
    { icon: 'phone', who: 'Arjun', text: 'Called about braces prices', from: 'Google search' },
    { icon: 'form', who: 'Meena', text: 'Quote for a family of four', from: 'Website form' },
  ];
  return (
    <div data-card="inbox" className={`${s.card} ${s.dark} p-[0.9em]`} style={at('30%', '72%', '68%', '40%', '62%', '38%')}>
      <span className={s.tag}>Enquiries</span>
      <div className="flex items-center justify-between text-[0.8em]">
        <span className="flex items-center gap-[0.5em] font-semibold"><span className={s.live} />New enquiries</span>
        <span className="text-white/60">Today</span>
      </div>
      <div className="mt-[0.6em] grid gap-[0.45em]">
        {notes.map((n) => (
          <div key={n.who} data-note className="flex items-center gap-[0.6em] rounded-[0.7em] bg-white/[0.07] p-[0.55em]">
            <span className="grid size-[2em] flex-none place-items-center rounded-[0.5em] bg-[#C8F56A] text-[#141218]"><LineIcon name={n.icon} className="size-[1.1em]" /></span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[0.78em] font-semibold">{n.who}</span>
              <span className="block truncate text-[0.68em] text-white/70">{n.text}</span>
            </span>
            <span className="flex-none rounded-full bg-white/10 px-[0.6em] py-[0.15em] text-[0.6em] text-white/80">{n.from}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
