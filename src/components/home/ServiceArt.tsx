import type { homeServices } from '@/content/plainOffer';

export default function ServiceArt({ service }: { service: typeof homeServices[number]['key'] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 100" fill="none" stroke="currentColor"
      className="service-art mx-auto my-2 h-auto w-full max-w-48 text-white/80" strokeLinecap="round" strokeLinejoin="round">
      {service === 'website' && (
        <g transform="translate(30 14) skewY(-5)">
          <path pathLength="1" opacity=".35" d="M-7 9v69h112M-14 16v69H94" />
          <rect width="114" height="71" rx="7" fill="#1b1b1d" />
          <path pathLength="1" d="M0 15h114M9 8h1m5 0h1m5 0h1M12 29h38M12 36h26M12 50h20" />
          <g className="art-detail"><rect x="61" y="24" width="43" height="37" rx="4" />
            <path pathLength="1" d="M62 54l12-14 9 8 8-9 12 13" /><circle cx="89" cy="32" r="3" /></g>
        </g>
      )}
      {service === 'seo' && (
        <>
          <path pathLength="1" opacity=".25" d="M20 17h140M20 39h140M20 61h140M20 83h140M45 8v84M90 8v84M135 8v84" />
          <path pathLength="1" strokeWidth="2" d="M20 80Q49 75 60 56T90 48T119 38L152 11M137 12l15-1-2 15" />
          <g className="art-detail"><circle cx="89" cy="48" r="23" fill="#202022" fillOpacity=".6" />
            <path pathLength="1" strokeWidth="4" d="M106 65l20 19" /><circle cx="89" cy="48" r="4" fill="white" /></g>
        </>
      )}
      {service === 'ads' && (
        <>
          <path pathLength="1" d="M15 50C15 -8 66 17 90 50S165 108 165 50S114 -8 90 50S15 108 15 50Z" />
          <path pathLength="1" opacity=".4" d="M23 50C23 6 63 18 90 50S157 94 157 50S117 6 90 50S23 94 23 50Z" />
          <g className="art-detail" fill="#252527"><circle cx="90" cy="50" r="17" />
            <path pathLength="1" fill="white" d="M86 43v14l11-7Z" /><circle cx="149" cy="16" r="4" /><circle cx="25" cy="77" r="4" /></g>
        </>
      )}
      {service === 'automation' && (
        <>
          <rect x="107" y="7" width="46" height="86" rx="8" />
          <path pathLength="1" d="M123 14h14M125 86h10M15 39h24m-15 9h15m-9 9h9" />
          <g className="art-detail"><path pathLength="1" fill="#242426" d="M50 28h80a7 7 0 017 7v24a7 7 0 01-7 7h-8v10l-13-10H50a7 7 0 01-7-7V35a7 7 0 017-7Z" />
            <path pathLength="1" d="M55 42h36M55 51h23m27-4 6 6 12-14" /></g>
        </>
      )}
    </svg>
  );
}
