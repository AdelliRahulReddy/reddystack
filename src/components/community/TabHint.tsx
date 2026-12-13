'use client';

import { useLinkStatus } from 'next/link';

/** Underline that shows while a Builders tab is loading (tabs are not prefetched). */
export default function TabHint() {
  const { pending } = useLinkStatus();
  return <span aria-hidden="true" className="club-pending" data-pending={pending || undefined}/>;
}
