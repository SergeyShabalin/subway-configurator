export const ANALYTICS_EVENT = {
  PAGE_VIEW: 'page_view',
  STATION_CREATED: 'station_created',
  LINE_CREATED: 'line_created',
  JSON_EXPORTED: 'json_exported',
  PDF_EXPORTED: 'pdf_exported',
} as const

export type AnalyticsEventName = (typeof ANALYTICS_EVENT)[keyof typeof ANALYTICS_EVENT]

export type AnalyticsMetadata = Record<string, string | number | boolean>

/** Тело запроса к /api/analytics. */
export interface AnalyticsPayload {
  event: AnalyticsEventName
  visitorId: string
  sessionId: string
  page: string
  locale: string
  referrer: string
  metadata?: AnalyticsMetadata
}
