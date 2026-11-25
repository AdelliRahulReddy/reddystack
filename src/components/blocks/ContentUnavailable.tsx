/**
 * Honest fallback shown on DB-backed pages when data cannot be read (the D1
 * database is not bound or not reachable). Never shows fake content.
 */
export default function ContentUnavailable() {
  return (
    <section className="site-wrap py-12 lg:py-24">
      <div className="max-w-[56ch] rounded-[var(--radius-card)] shadow-card border border-line bg-raised p-8">
        <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">Content not available yet</h2>
        <p className="mt-3 text-muted-foreground">
          This content reads from the shared database and is not available right now. Please message us on WhatsApp
          and we will reply with the details.
        </p>
      </div>
    </section>
  );
}
