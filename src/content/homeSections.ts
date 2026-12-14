export const groups: { tag: string; name: string; icon: string; items: { name: string; href?: string }[]; foot: string }[] = [
  {
    tag: 'Local businesses', name: 'Shops, clinics & services',
    icon: 'M4 9l1-5h14l1 5 M4 9h16v11H4z M9 20v-6h6v6',
    items: [{ name: 'Dentists', href: '/industries/dentists' }, { name: 'Contractors', href: '/industries/contractors' }, { name: 'Clinics' }, { name: 'Salons' }, { name: 'Restaurants' }, { name: 'Gyms' }],
    foot: 'Calls, bookings & visits',
  },
  {
    tag: 'Brands & startups', name: 'Products & online stores',
    icon: 'M6 2l-2 5v13h16V7l-2-5z M4 7h16 M16 11a4 4 0 0 1-8 0',
    items: [{ name: 'D2C brands' }, { name: 'Online stores' }, { name: 'SaaS' }, { name: 'App launches' }, { name: 'Manufacturers' }, { name: 'Exporters' }],
    foot: 'Sales, sign ups & leads',
  },
  {
    tag: 'Professionals', name: 'Portfolios & solo brands',
    icon: 'M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4 21c1-4 4-6 8-6s7 2 8 6',
    items: [{ name: 'Portfolios' }, { name: 'Consultants' }, { name: 'Doctors' }, { name: 'Lawyers' }, { name: 'Architects' }, { name: 'Creators' }],
    foot: 'Trust, enquiries & clients',
  },
];

export const promises = [
  { title: 'Price agreed before we start', line: 'Written fixed quote. Ad spend is always separate.' },
  { title: 'You own everything', line: 'Domain, website, and ad accounts stay in your name.' },
  // Timelines come from each service's delivery_time; an item whose title has no timeline is hidden.
  { title: 'Landing page live in {delivery:landing-page-basic}', line: 'Counted from the advance. Full business websites in {delivery:website}.' },
];

export const marqueeRows = [
  ['Landing Pages', 'Business Websites', 'Local SEO', 'Meta Ads', 'WhatsApp Leads', 'Schema Markup', 'Fixed Prices', 'Written Scope & Pricing'],
  ['Dental Clinics', 'Contractors', 'D2C Brands', 'Consultants', 'Restaurants', 'Gyms & Fitness', 'Manufacturers', 'Solo Founders'],
] as const;
