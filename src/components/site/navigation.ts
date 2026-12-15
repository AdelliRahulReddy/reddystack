import { publishedHubs } from '@/data/MarketConfig';

export const buildersLink = { title: 'Builders', href: '/community' } as const;

// One menu for every public page. The header, the phone menu and the footer
// all read from here, so a visitor sees the same structure everywhere.
export const primaryNav = [
  { title: 'Home', href: '/' },
  { title: 'Services', href: '/service' },
  { title: 'Pricing', href: '/pricing' },
  { title: 'Works', href: '/works' },
  { title: 'Process', href: '/process' },
  { title: 'FAQ', href: '/faq' },
  buildersLink,
  { title: 'Contact', href: '/contact' },
] as const;

/** Footer: pages that are not in the main menu but must never be hidden. */
export const moreNav = [
  { title: 'Price calculator', href: '/calculator' },
  { title: 'About Rahul', href: '/about' },
  { title: 'Founder profile', href: '/about/rahul-reddy-adelli' },
  { title: 'Portfolio notes', href: '/portfolio' },
  { title: 'Guides and articles', href: '/blog' },
] as const;

export const legalNav = [
  { title: 'Privacy', href: '/privacy-policy' },
  { title: 'Terms', href: '/terms' },
  { title: 'Revision policy', href: '/revision-policy' },
] as const;

/** The one action every page header offers. */
export const enquireAction = { title: 'Enquire', href: '/contact' } as const;

/** True when `href` is the current page or a section of it. Home matches only itself. */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === '/') return pathname === '/' || pathname === '/in';
  return pathname === href || pathname.startsWith(href + '/');
}

/** Keep country visitors on their local calculator and quote form. */
export function hubHref(pathname: string | null, href: string) {
  if (pathname === '/' && href === '/pricing') return '#local-pricing';
  if (!publishedHubs().some(hub => hub.code !== 'in' && pathname === '/' + hub.code)) return href;
  switch (href) {
    case '/pricing':
    case '/calculator': return '#prices';
    case '/service': return '#services';
    case '/faq': return '#home-faq';
    case '/contact': return `/contact?source=${pathname}`;
    default: return href;
  }
}
