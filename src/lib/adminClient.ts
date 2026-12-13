'use client';

import type { BundleUpdate } from './bundles';
import type { EnquiryUpdate } from './enquiries';
import type { FaqInput } from './faqs';
import type { ServiceInput, ServiceOptionInput } from './services';
import type { SiteContentInput, SiteContentSection } from './siteContent';
import type { WorkInput } from './works';
import type { SettingKey } from '@/types/database';

// Browser side of the admin panel: every save goes to /api/admin/<action>,
// which checks the Cloudflare Access token and writes to D1.
async function call(action: string, ...args: unknown[]): Promise<boolean> {
  try {
    const res = await fetch(`/api/admin/${action}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ args }),
    });
    return res.ok && !res.redirected && (await res.json())?.ok === true;
  } catch {
    return false;
  }
}

export const updateBundle = (id: string, patch: BundleUpdate) => call('updateBundle', id, patch);
export const updateEnquiry = (id: string, patch: EnquiryUpdate) => call('updateEnquiry', id, patch);
export const saveFaq = (faq: FaqInput) => call('saveFaq', faq);
export const deleteFaq = (id: string) => call('deleteFaq', id);
export const saveService = (service: ServiceInput) => call('saveService', service);
export const setServiceActive = (id: string, isActive: boolean) => call('setServiceActive', id, isActive);
export const saveServiceOption = (option: ServiceOptionInput) => call('saveServiceOption', option);
export const saveSetting = (key: SettingKey, value: string) => call('saveSetting', key, value);
export const saveSiteContent = (section: SiteContentSection, input: SiteContentInput) => call('saveSiteContent', section, input);
export const saveWork = (work: WorkInput) => call('saveWork', work);
export const setWorkShown = (id: string, isShown: boolean) => call('setWorkShown', id, isShown);
