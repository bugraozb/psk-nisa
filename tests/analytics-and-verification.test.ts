import { describe, it, expect } from 'vitest';
import { trackEvent } from '@/lib/analytics';

describe('Cookie-free analytics wrapper', () => {
  it('never throws when invoked in non-production/test environments', () => {
    expect(() => trackEvent('whatsapp_click', { source: 'floating' })).not.toThrow();
    expect(() =>
      trackEvent('contact_form_submitted', { preference: 'ankara' })
    ).not.toThrow();
  });
});
