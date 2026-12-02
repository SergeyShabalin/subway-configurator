'use client'

import { useAnalyticsConsent } from '@/hooks/useAnalyticsConsent'
import { trackEvent } from '@/src/lib/analytics/track'
import { ANALYTICS_EVENT } from '@/src/lib/analytics/types'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Отправляет просмотр страницы после согласия и при смене адреса. Ничего не рисует. */
export const AnalyticsTracker = () => {
  const pathname = usePathname()
  const { consent } = useAnalyticsConsent()
  const isGranted = consent === 'granted'

  useEffect(() => {
    if (!isGranted) return

    trackEvent(ANALYTICS_EVENT.PAGE_VIEW)
  }, [isGranted, pathname])

  return null
}
