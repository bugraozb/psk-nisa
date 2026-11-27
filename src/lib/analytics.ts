'use client';

import { track } from '@vercel/analytics';

export type AnalyticsEventName = 'whatsapp_click' | 'contact_form_submitted';

export function trackEvent(
  name: AnalyticsEventName,
  properties?: Record<string, string>
): void {
  try {
    track(name, properties);
  } catch {
    // Analytics must never interrupt user navigation or form submission
  }
}
