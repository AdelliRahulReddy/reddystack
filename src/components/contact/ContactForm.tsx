'use client';

import { EnquiryTurnstile } from '@/components/contact/EnquiryTurnstile';

import { useRef, useState, useSyncExternalStore } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import LineIcon from '@/components/blocks/LineIcon';

import { trackLeadEvent } from '@/components/analytics/gaEvents';
import { enquiryMarket, readAttribution } from '@/lib/attribution';
import { contactDetails } from '@/lib/contactDetails';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { contactBudgetOptions, hubBudgetOptions } from '@/data/contactOptions';
import { hubCopy } from '@/content/countryHubs';
import { CUSTOM_INTENTS, isCustomIntent } from '@/lib/customIntents';
import type { EnquiryChoice } from '@/lib/enquiryChoices';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

type FormData = { name: string; phone: string; email: string; company: string; message: string };

// Same limits as /api/contact.
const noop = () => () => {};
/** The hub whose currency the budgets use; '' means rupees (India, or no market). */
const budgetHub = (code: string | undefined) => (code && hubBudgetOptions[code] ? code : '');

const schema = yup
  .object({
    name: yup.string().trim().max(100).required().label('Name'),
    company: yup.string().trim().max(200).required().label('Business name'),
    ...contactDetails,
    message: yup.string().trim().max(4000).required().label('Message'),
  })
  .required();

const MESSAGE_MAX = 4000;

const chip =
  'min-h-11 cursor-pointer rounded-full border border-white/15 bg-surface-2 px-4 py-2 text-sm font-medium text-text transition-colors hover:border-white/50 aria-pressed:bg-action aria-pressed:text-action-ink';

function FieldError({ id, message }: { id: string; message?: string }) {
  return <p id={id} role="alert" className="min-h-5 pt-2 text-xs text-coral">{message}</p>;
}

type Props = {
  choices: EnquiryChoice[];
  initialServices: string[];
  estimate: boolean;
  sourcePage: string;
  whatsappNumber: string;
  initialMessage?: string;
};

export default function ContactForm({ choices, initialServices, estimate, sourcePage, whatsappNumber, initialMessage = '' }: Props) {
  const interactive = useSyncExternalStore(noop, () => true, () => false);
  const honeypot = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState(initialServices);
  const services = choices.filter(c => selected.includes(c.slug)).map(c => c.title);
  const customOptions = initialServices.filter(isCustomIntent).filter(slug => !choices.some(c => c.slug === slug));
  const customIntents = customOptions.filter(slug => selected.includes(slug));
  const [budget, setBudget] = useState<string | null>(null);
  // Budget brackets follow the intended market: the page that sent the visitor here, else the page their visit started on.
  const hub = useSyncExternalStore(
    noop,
    () => budgetHub(enquiryMarket(readAttribution(), sourcePage)),
    () => budgetHub(enquiryMarket(undefined, sourcePage)),
  );
  const [submitting, setSubmitting] = useState(false);
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [submitError, setSubmitError] = useState('');
  const [sentRef, setSentRef] = useState<string | null>(null);

  const { register, handleSubmit, reset, control, getValues, setValue, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema), defaultValues: { message: initialMessage } });
  const messageLength = useWatch({ control, name: 'message' })?.length ?? 0;
  const whatsapp = buildWhatsAppLink(whatsappNumber, 'Hi, I want more enquiries for my business.');

  const toggleService = (slug: string) => {
    setSelected(prev => prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]);
    // An estimate is specific to the original selection. Never erase a buyer's edits.
    if (estimate && getValues('message') === initialMessage) {
      setValue('message', '', { shouldDirty: true });
    }
  };

  const onSubmit = async (data: FormData) => {
    if (submitting) return;
    if (!token) {
      setSubmitError('Please complete the security check before sending.');
      return;
    }
    setSubmitError('');
    setSubmitting(true);
    const budgetValue = budget ?? 'Not specified';
    const landing = readAttribution();
    const attribution = { ...landing, market: enquiryMarket(landing, sourcePage) };
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeToken: token,
          formAction: 'enquiry_contact',
          ...data,
          website: honeypot.current?.value || '',
          budget: budgetValue,
          services,
          customIntents,
          sourcePage,
          attribution,
        }),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true || typeof result.requestId !== 'string' || !result.requestId.trim()) throw new Error(result?.error || 'Unable to send the message right now.');

      trackLeadEvent('contact_form_submit', {
        contact_method: 'form',
        form_location: 'contact_page',
        selected_budget: budgetValue,
        selected_services: [...services, ...customIntents.map(slug => CUSTOM_INTENTS[slug])].join(', '),
        source_page: sourcePage || '/contact',
        landing_page: attribution.landing_page,
        market: attribution.market,
        lead_id: result.requestId,
      });
      setSentRef(result.requestId ?? '');
      reset();
      setBudget(null);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send the message right now.');
    } finally {
      setToken('');
      setAttempt((count) => count + 1);
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
        {sentRef !== null ? (
          <div
            role="status"
            className="grid justify-items-start gap-6 py-6"
          >
            <span className="grid size-14 place-items-center rounded-full border-2 border-text bg-green text-text"><LineIcon name="check" className="size-7" /></span>
            <h2 className="text-2xl lg:text-4xl">Message sent.</h2>
            <p className="max-w-[48ch] text-muted-foreground">
              Thank you. Rahul reads every enquiry himself and will use the contact details you shared.
              {sentRef && <> Your reference is <span className="tabular-nums text-ivory">{sentRef.slice(0, 8)}</span>.</>}
            </p>
            <Button type="button" variant="ghost" onClick={() => setSentRef(null)}>Send another enquiry</Button>
          </div>
        ) : (
          <form
            aria-busy={!interactive || submitting}
            noValidate
            onSubmit={(event) => { void handleSubmit(onSubmit)(event); }}
            className="grid gap-10"
          >
            <div hidden>
              <label htmlFor="contact-website">Leave this field empty</label>
              <input ref={honeypot} id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-x-6 gap-y-2 min-[641px]:grid-cols-2">
              <div>
                <Label htmlFor="contact-name">Your name</Label>
                <Input id="contact-name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby="contact-name-error" {...register('name')} />
                <FieldError id="contact-name-error" message={errors.name?.message} />
              </div>
              <div>
                <Label htmlFor="contact-company">Business name</Label>
                <Input id="contact-company" autoComplete="organization" aria-invalid={Boolean(errors.company)} aria-describedby="contact-company-error" {...register('company')} />
                <FieldError id="contact-company-error" message={errors.company?.message} />
              </div>
              <p id="contact-method-hint" className="pb-2 text-sm text-muted-foreground min-[641px]:col-span-2">Leave an email address or phone number so Rahul can reply.</p>
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" autoComplete="email" spellCheck={false} aria-invalid={Boolean(errors.email)} aria-describedby="contact-method-hint contact-email-error" {...register('email', { deps: 'phone' })} />
                <FieldError id="contact-email-error" message={errors.email?.message} />
              </div>
              <div>
                <Label htmlFor="contact-phone">Phone (WhatsApp)</Label>
                <Input id="contact-phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby="contact-method-hint contact-phone-error" {...register('phone')} />
                <FieldError id="contact-phone-error" message={errors.phone?.message} />
              </div>
            </div>

            {(choices.length > 0 || customOptions.length > 0) && (
              <fieldset>
                <legend className="font-display text-2xl font-bold">What do you need?</legend>
                <p className="mt-1 text-sm text-muted-foreground">Optional. Pick any that fit.</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {choices.map((c) => {
                    const on = selected.includes(c.slug);
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        disabled={!interactive}
                        aria-pressed={on}
                        onClick={() => toggleService(c.slug)}
                        className={chip}
                      >
                        {c.title}
                      </button>
                    );
                  })}
                  {customOptions.map(slug => (
                    <button key={slug} type="button" disabled={!interactive} aria-pressed={selected.includes(slug)} onClick={() => toggleService(slug)} className={chip}>
                      {CUSTOM_INTENTS[slug]}
                    </button>
                  ))}
                </div>
                {customIntents.map(slug => <p key={slug} className="mt-3 text-sm text-muted-foreground">{CUSTOM_INTENTS[slug]} is quoted after Rahul reads your message. There is no fixed price. Tap it again to remove it.</p>)}
              </fieldset>
            )}

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <Label htmlFor="contact-message">What do you want more of?</Label>
                <span className={cn('tabular-nums text-xs', messageLength > MESSAGE_MAX ? 'text-coral' : 'text-faint')} aria-live="polite">
                  {messageLength > MESSAGE_MAX * 0.8 ? `${messageLength} / ${MESSAGE_MAX}` : ''}
                </span>
              </div>
              <Textarea
                id="contact-message"
                rows={5}
                placeholder="WhatsApp chats, calls, Instagram DMs or form fills? Tell us your business and city."
                aria-invalid={Boolean(errors.message)}
                aria-describedby="contact-message-error contact-message-hint"
                {...register('message')}
              />
              <p id="contact-message-hint" className="pt-2 text-xs text-faint">Keep passwords, payment details and private customer records out of the form.</p>
              <FieldError id="contact-message-error" message={errors.message?.message} />
            </div>

            <fieldset>
              <legend className="font-display text-2xl font-bold">Budget range</legend>
              <p className="mt-1 text-sm text-muted-foreground">{hub ? `Optional. In ${hubCopy[hub].currencyName}, for the work only.` : 'Optional. Ad spend is separate and paid directly to Meta.'}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(hub ? hubBudgetOptions[hub] : contactBudgetOptions).map((o) => {
                  const on = budget === o.title;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={!interactive}
                      aria-pressed={on}
                      onClick={() => setBudget(on ? null : o.title)}
                      className={chip}
                    >
                      {o.title}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {submitError && (
              <p role="alert" className="border-2 border-[#B42318] bg-surface px-6 py-4 text-sm text-ivory">
                {submitError}{' '}
                <a href={whatsapp} target="_blank" rel="noreferrer" className="font-medium text-action-text underline underline-offset-4">Send it on WhatsApp instead</a>.
              </p>
            )}

            <EnquiryTurnstile key={attempt} action="enquiry_contact" onToken={setToken} />
            <div className="flex flex-wrap items-center gap-6">
              <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : <>Send enquiry</>}
              </Button>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="text-sm font-medium text-action-text underline underline-offset-4 hover:text-ivory">
                Or WhatsApp us directly
              </a>
            </div>
            <p className="-mt-6 text-sm text-faint">An enquiry does not start paid work.</p>
          </form>
        )}
    </div>
  );
}
