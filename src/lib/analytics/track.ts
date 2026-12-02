import { routing } from '@/i18n/routing'
import { hasAnalyticsConsent } from './consent'
import { getSessionId, getVisitorId } from './identity'
import type { AnalyticsEventName, AnalyticsMetadata, AnalyticsPayload } from './types'

const ENDPOINT = '/api/analytics'

const resolveLocale = (pathname: string): string => {
  const segment = pathname.split('/')[1]
  return routing.locales.find((locale) => locale === segment) ?? routing.defaultLocale
}

/** Только хост источника перехода. Свой сайт не считается источником. */
const resolveReferrerHost = (): string => {
  if (!document.referrer) return ''

  try {
    const { hostname } = new URL(document.referrer)
    return hostname === window.location.hostname ? '' : hostname
  } catch {
    return ''
  }
}

const buildPayload = (
  event: AnalyticsEventName,
  metadata?: AnalyticsMetadata
): AnalyticsPayload => {
  const { pathname } = window.location

  return {
    event,
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    page: pathname,
    locale: resolveLocale(pathname),
    referrer: resolveReferrerHost(),
    metadata,
  }
}

/**
 * Отправляет событие, только если пользователь принял статистику.
 * Ошибки сети не влияют на работу приложения.
 */
export const trackEvent = (event: AnalyticsEventName, metadata?: AnalyticsMetadata): void => {
  if (!hasAnalyticsConsent()) return

  void fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildPayload(event, metadata)),
    keepalive: true,
  }).catch(() => undefined)
}
