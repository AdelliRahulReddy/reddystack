'use client';

import { useEffect } from 'react';

import { captureLanding } from '@/lib/attribution';

/** Remembers the first public page of this visit, so an enquiry shows where it started. Renders nothing. */
export default function AttributionCapture() {
  useEffect(captureLanding, []);
  return null;
}
