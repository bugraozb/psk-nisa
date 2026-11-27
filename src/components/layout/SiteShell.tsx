'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { FloatingWhatsAppButton } from './FloatingWhatsAppButton';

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
    <>
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter instagramUrl={instagramUrl} linkedinUrl={linkedinUrl} />
      <FloatingWhatsAppButton
        whatsappNumber={whatsappNumber}
        whatsappPrefill={whatsappPrefill}
      />
    </>
  );
}
