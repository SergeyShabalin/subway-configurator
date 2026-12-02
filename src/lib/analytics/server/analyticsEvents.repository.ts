import { AnalyticsPayload } from '@/src/lib/analytics/types'
import { getSql } from './db'
import type { DeviceType } from './resolveDeviceType'

export interface AnalyticsEventRecord extends AnalyticsPayload {
  country: string | null
  deviceType: DeviceType
}

export const analyticsEventsRepo = {
  insert: async (record: AnalyticsEventRecord): Promise<void> => {
    const sql = getSql()
    const metadata = record.metadata ? JSON.stringify(record.metadata) : null

    await sql`
      insert into analytics_events (
        event_name, visitor_id, session_id, page, locale,
        country, device_type, referrer, metadata
      ) values (
        ${record.event}, ${record.visitorId}, ${record.sessionId}, ${record.page}, ${record.locale},
        ${record.country}, ${record.deviceType}, ${record.referrer || null}, ${metadata}::jsonb
      )
    `
  },
}
