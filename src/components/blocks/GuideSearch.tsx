export default function GuideSearch({ query = '' }: { query?: string }) {
  return (
    <form action="/blog" method="get" role="search" className="flex w-full max-w-[520px] items-center gap-2 rounded-full border border-[#707078] bg-surface p-1.5 pl-5 focus-within:border-white focus-within:ring-1 focus-within:ring-white">
      <label htmlFor="blog-q" className="sr-only">Search guides and articles</label>
      <input id="blog-q" type="search" name="q" defaultValue={query} maxLength={120} placeholder="Search guides" className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-text placeholder:text-muted focus:outline-none" />
      <button type="submit" className="btn min-h-11 rounded-full bg-action px-5 text-sm font-semibold text-action-ink hover:bg-action-hover">Search</button>
    </form>
  );
}
