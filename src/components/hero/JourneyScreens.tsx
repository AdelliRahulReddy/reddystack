import LineIcon from '@/components/blocks/LineIcon';

/*
 * The three example phone screens of an enquiry's journey. Plain markup, no
 * motion of their own: the hero decides which one is showing.
 */

const row = 'flex items-center gap-3 rounded-xl bg-surface px-3 py-3 text-sm text-text shadow-[0_0_0_1px_var(--color-edge)]';
const dot = 'grid size-7 flex-none place-items-center rounded-full bg-surface-2';

export function AdScreen() {
  return (
    <div className="rounded-2xl bg-surface p-3 shadow-[0_0_0_1px_var(--color-edge)]">
      <p className="text-xs font-medium text-muted">Your business, sponsored</p>
      <div className="mt-3 grid h-32 place-items-center rounded-xl bg-action px-4 text-center font-display text-xl font-semibold leading-tight text-action-ink">
        Free check-up this week
      </div>
      <p className="mt-3 text-sm text-text">Same-day visits near you.</p>
      <span className="mt-3 block rounded-full bg-surface-2 py-3 text-center text-sm font-semibold text-text">Send message</span>
    </div>
  );
}

export function ReplyScreen() {
  return (
    <div className="grid gap-2">
      <p className="px-1 text-sm font-medium text-muted">The customer picks a way:</p>
      <div className={row}><span className={dot}><LineIcon name="message" className="size-4" /></span>WhatsApp message</div>
      <div className={row}><span className={dot}><LineIcon name="phone" className="size-4" /></span>A phone call</div>
      <div className={row}><span className={dot}><LineIcon name="form" className="size-4" /></span>A short form</div>
    </div>
  );
}

export function EnquiryScreen() {
  return (
    <div className="rounded-2xl bg-surface p-4 text-text shadow-[0_0_0_1px_var(--color-edge)]">
      <p className="flex items-center gap-2 text-sm font-semibold"><LineIcon name="bell" className="size-4 text-action-text" /> New enquiry</p>
      <p className="mt-2 font-display text-lg font-semibold leading-snug">WhatsApp message, from your Instagram ad.</p>
      <p className="mt-2 text-sm text-muted">Name and phone number included.</p>
      <span className="mt-4 inline-block rounded-full bg-action px-6 py-2 text-sm font-semibold text-action-ink">Reply</span>
    </div>
  );
}

export const journeyScreens = [AdScreen, ReplyScreen, EnquiryScreen];
