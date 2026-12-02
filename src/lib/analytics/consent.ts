export const CONSENT_STORAGE_KEY = 'analytics-consent'

export type ConsentValue = 'granted' | 'denied' | null

const isConsentValue = (value: unknown): value is Exclude<ConsentValue, null> =>
  value === 'granted' || value === 'denied'

/**
 * Читает выбор пользователя напрямую из localStorage (вне React).
 * Формат совпадает с хуком useLocalStorage: значение хранится как JSON.
 * Если хранилище недоступно, согласия нет.
 */
export const readConsent = (): ConsentValue => {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (raw === null) return null

    const parsed: unknown = JSON.parse(raw)
    return isConsentValue(parsed) ? parsed : null
  } catch {
    return null
  }
}

export const hasAnalyticsConsent = (): boolean => readConsent() === 'granted'
