import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Keep the public business link separate from the hidden "website" spam trap.
export function projectMessage(message: string, form: HTMLFormElement) {
  const values = new FormData(form);
  const details = [
    ['serviceArea', 'Service area'],
    ['businessLink', 'Website or Maps'],
    ['startTime', 'Preferred start'],
  ].flatMap(([name, label]) => {
    const value = values.get(name)?.toString().trim();
    return value ? [label + ': ' + value] : [];
  });
  return [message, ...details].join('\n');
}

export default function ProjectDetails({ market }: { market: string }) {
  if (market !== 'us' && market !== 'ae') return null;
  return (
    <fieldset className="min-w-0 border-t border-white/10 pt-4">
      <legend className="pr-3 font-semibold">Project details (optional)</legend>
      <p className="mb-4 text-sm text-muted">Help Rahul tailor your quote in {market === 'us' ? 'USD' : 'AED'}.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <Label htmlFor="service-area">{market === 'us' ? 'Cities or ZIP codes served' : 'Emirates or areas served'}</Label>
          <Input id="service-area" name="serviceArea" maxLength={140} autoComplete="off" placeholder={market === 'us' ? 'Austin, Round Rock' : 'Dubai Marina, JLT'} />
        </div>
        <div className="min-w-0 space-y-2">
          <Label htmlFor="start-time">Preferred start</Label>
          <select id="start-time" name="startTime" className="h-11 w-full rounded-xl border border-[#707078] bg-graphite px-3 text-sm text-ivory focus-visible:ring-2 focus-visible:ring-ring">
            <option value="">No date yet</option>
            <option>Within 2 weeks</option>
            <option>Within a month</option>
            <option>In 1 to 3 months</option>
            <option>Just researching</option>
          </select>
        </div>
        <div className="min-w-0 space-y-2 sm:col-span-2">
          <Label htmlFor="business-link">Website or Google Maps link</Label>
          <Input id="business-link" name="businessLink" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={500} placeholder="example.com" />
        </div>
      </div>
    </fieldset>
  );
}
