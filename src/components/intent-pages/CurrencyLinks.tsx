import { hubCopy } from '@/content/countryHubs';

/** Country hubs with their own currency, for the "prices in your currency" row. */
const hubCurrencyLinks = ['us', 'uk', 'ae', 'ca', 'sg'].map((code) => [code, hubCopy[code].currencyName] as const);

export default function CurrencyLinks({ className = '' }: { className?: string }) {
  return (
    <p className={`body-5 text-muted ${className}`}>
      Outside India? See prices in{' '}
      {hubCurrencyLinks.map(([code, name], i) => (
        <span key={code}>{i > 0 && ' · '}<a href={`/${code}`} className="font-semibold text-action-text underline underline-offset-4">{name}</a></span>
      ))}
    </p>
  );
}
