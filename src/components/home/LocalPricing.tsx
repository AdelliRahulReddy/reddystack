import Link from 'next/link';
import { marketHref, publishedHubs } from '@/data/MarketConfig';

export default function LocalPricing() {
  return (
    <div id="local-pricing" tabIndex={-1} className="site-wrap my-6">
      <p className="mono-label text-xs text-muted">Choose your country to see prices</p>
      <p className="mt-2 text-sm text-muted">Prices are fixed in writing. You work directly with Rahul, the founder.</p>
      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {publishedHubs().map((hub) => (
          <li key={hub.code}>
            <Link
              href={marketHref(hub.code)}
              hrefLang={hub.hreflang}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-dashed border-white/20 bg-[#18181c] px-3 py-1 text-xs text-muted transition-colors hover:border-white/45 hover:text-text"
            >
              <span className="font-mono font-bold uppercase text-text">{hub.code}</span>
              <span>{hub.countryName}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
