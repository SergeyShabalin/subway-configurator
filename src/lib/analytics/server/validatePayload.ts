import {
  ANALYTICS_EVENT,
  type AnalyticsEventName,
  type AnalyticsMetadata,
  type AnalyticsPayload,
} from '@/src/lib/analytics/types'

const EVENT_NAMES: ReadonlySet<string> = new Set(Object.values(ANALYTICS_EVENT))

const MAX_ID_LENGTH = 64
const MAX_PAGE_LENGTH = 200
const MAX_LOCALE_LENGTH = 10
const MAX_REFERRER_LENGTH = 255
const MAX_METADATA_KEYS = 10
const MAX_METADATA_JSON_LENGTH = 1000

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isBoundedString = (value: unknown, maxLength: number): value is string =>
  typeof value === 'string' && value.length <= maxLength

const isId = (value: unknown): value is string =>
  isBoundedString(value, MAX_ID_LENGTH) && value.length > 0

const isEventName = (value: unknown): value is AnalyticsEventName =>
  typeof value === 'string' && EVENT_NAMES.has(value)

const isMetadataValue = (value: unknown): boolean =>
  typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'

const isMetadata = (value: unknown): value is AnalyticsMetadata => {
  if (!isRecord(value)) return false

  const entries = Object.entries(value)

  return (
    entries.length <= MAX_METADATA_KEYS &&
    entries.every(([, item]) => isMetadataValue(item)) &&
    JSON.stringify(value).length <= MAX_METADATA_JSON_LENGTH
  )
}

/** Возвращает проверенный payload или null, если тело запроса некорректно. */
export const validateAnalyticsPayload = (input: unknown): AnalyticsPayload | null => {
  if (!isRecord(input)) return null

  const { event, visitorId, sessionId, page, locale, referrer, metadata } = input

  if (!isEventName(event)) return null
  if (!isId(visitorId) || !isId(sessionId)) return null
  if (!isBoundedString(page, MAX_PAGE_LENGTH)) return null
  if (!isBoundedString(locale, MAX_LOCALE_LENGTH)) return null
  if (!isBoundedString(referrer, MAX_REFERRER_LENGTH)) return null
  if (metadata !== undefined && !isMetadata(metadata)) return null

  return { event, visitorId, sessionId, page, locale, referrer, metadata }
}
