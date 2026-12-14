'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { captureLanding, marketFromPath, rememberMarket } from '@/lib/attribution';

/** Remembers the first public page of this visit and the last country hub viewed. Renders nothing. */
export default function AttributionCapture() {
  const pathname = usePathname();
  useEffect(captureLanding, []);
  useEffect(() => { rememberMarket(marketFromPath(pathname ?? '')); }, [pathname]);
  return null;
}
