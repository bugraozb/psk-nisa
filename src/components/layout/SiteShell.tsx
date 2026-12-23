'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { FloatingWhatsAppButton } from './FloatingWhatsAppButton';
import { ContactDrawerProvider } from '@/components/contact/ContactDrawerContext';
import { QuickContactDrawer } from '@/components/contact/QuickContactDrawer';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { PointerAura } from '@/components/motion/PointerAura';

interface SiteShellProps {
  children: React.ReactNode;
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
  whatsappNumber?: string | null;
  whatsappPrefill?: string | null;
}

export function SiteShell({
  children,
  instagramUrl,
  linkedinUrl,
  whatsappNumber,
  whatsappPrefill,
}: SiteShellProps) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith('/studio');

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <ContactDrawerProvider>
      <SmoothScrollProvider />
      <PointerAura />
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter instagramUrl={instagramUrl} linkedinUrl={linkedinUrl} />
      <FloatingWhatsAppButton
        whatsappNumber={whatsappNumber}
        whatsappPrefill={whatsappPrefill}
      />
      <QuickContactDrawer
        whatsappNumber={whatsappNumber}
        whatsappPrefill={whatsappPrefill}
      />
    </ContactDrawerProvider>
  );
}
