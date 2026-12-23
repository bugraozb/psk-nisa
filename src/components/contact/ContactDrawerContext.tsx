'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import type { ContactFormValues } from '@/lib/contact-schema';

interface ContactDrawerContextValue {
  isOpen: boolean;
  initialPreference: ContactFormValues['sessionPreference'];
  initialTopic: string;
  openDrawer: (options?: {
    preference?: ContactFormValues['sessionPreference'];
    topic?: string;
  }) => void;
  closeDrawer: () => void;
}

const ContactDrawerContext = createContext<ContactDrawerContextValue>({
  isOpen: false,
  initialPreference: 'ankara',
  initialTopic: '',
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function ContactDrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialPreference, setInitialPreference] =
    useState<ContactFormValues['sessionPreference']>('ankara');
  const [initialTopic, setInitialTopic] = useState('');

  const openDrawer = useCallback(
    (options?: { preference?: ContactFormValues['sessionPreference']; topic?: string }) => {
      if (options?.preference) {
        setInitialPreference(options.preference);
      }
      setInitialTopic(options?.topic ?? '');
      setIsOpen(true);
    },
    []
  );

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ContactDrawerContext.Provider
      value={{ isOpen, initialPreference, initialTopic, openDrawer, closeDrawer }}
    >
      {children}
    </ContactDrawerContext.Provider>
  );
}

export function useContactDrawer() {
  return useContext(ContactDrawerContext);
}
