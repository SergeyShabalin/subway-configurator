'use client'

import { CONSENT_STORAGE_KEY, type ConsentValue } from '@/src/lib/analytics/consent'
import { useLocalStorage } from './useLocalStorage'

const INITIAL_CONSENT: ConsentValue = null

export const useAnalyticsConsent = () => {
  const [consent, setConsent, isMounted] = useLocalStorage<ConsentValue>(
    CONSENT_STORAGE_KEY,
    INITIAL_CONSENT
  )

  const grant = () => setConsent('granted')
  const deny = () => setConsent('denied')

  return { consent, isMounted, grant, deny }
}
