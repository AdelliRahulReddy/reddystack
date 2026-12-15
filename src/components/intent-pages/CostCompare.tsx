import type { IntentLandingPage } from '@/data/IntentLandingPagesData';

type Compare = NonNullable<IntentLandingPage['compare']>;
type Roles = NonNullable<IntentLandingPage['roles']>;

/** One package against the other. A row whose delivery time is missing is left out, so no timeline is invented. */
export function CompareTable({ compare }: { compare: Compare }) {
  const rows = compare.rows.filter((r) => r.a.trim() && r.b.trim());
  if (!rows.length) return null;
  return (
    <section className="section pt-0" aria-labelledby="compare-title">
      <div className="site-wrap">
        <h2 id="compare-title" className="heading-3">{compare.title}</h2>
        <p className="mt-3 max-w-[64ch] text-muted">{compare.intro}</p>
        <div className="mt-6">
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">{compare.title}</caption>
            <thead className="mono-label text-label text-muted">
              <tr><th scope="col" className="py-3 pr-4 font-normal">What you compare</th>{compare.columns.map((c) => <th key={c} scope="col" className="py-3 pr-4 font-normal">{c}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-white/[0.09]">
                  <th scope="row" className="py-3 pr-4 align-top font-normal text-muted">{r.label}</th>
                  <td className="py-3 pr-4 align-top font-semibold">{r.a}</td>
                  <td className="py-3 pr-4 align-top font-semibold">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Who handles what, in plain columns. */
export function RoleColumns({ roles }: { roles: Roles }) {
  return (
    <section className="section pt-0" aria-labelledby="roles-title">
      <div className="site-wrap">
        <h2 id="roles-title" className="heading-3">{roles.title}</h2>
        <p className="mt-3 max-w-[64ch] text-muted">{roles.intro}</p>
        <div className="mt-6 grid gap-6 min-[900px]:grid-cols-3">
          {roles.columns.map((c) => (
            <div key={c.title} className="card-soft p-6">
              <h3 className="font-display text-title font-bold">{c.title}</h3>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-muted">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
