import Image from 'next/image';

import type { Work } from '@/types/database';

/** True when the owner has added a real picture in Admin → Works. */
export const hasWorkImage = (work: Work) => !!work.image_url && /^(https:\/\/|\/)/.test(work.image_url);

/**
 * The real picture for a work card (a screenshot or ad creative the owner adds
 * in Admin → Works). Without one the card is text only: never a stock, invented
 * or placeholder image. Unoptimized so any https URL the owner pastes works
 * without a config change.
 */
export default function WorkPicture({ work }: { work: Work }) {
  if (!hasWorkImage(work)) return null;
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface-2">
      <Image
        src={work.image_url}
        alt={`${work.title}${work.client_name ? ` for ${work.client_name}` : ''}`}
        fill
        unoptimized
        loading="lazy"
        sizes="(max-width: 700px) 100vw, 33vw"
        className="object-cover object-top"
      />
    </div>
  );
}
