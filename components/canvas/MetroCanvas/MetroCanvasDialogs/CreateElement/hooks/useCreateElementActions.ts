import { trackEvent } from '@/src/lib/analytics/track'
import { ANALYTICS_EVENT } from '@/src/lib/analytics/types'
import { linesService, stationsService } from '@/src/lib/services'
import type { CreateLinePayload, CreateStationPayload } from '../types'

export const useCreateElementActions = (reloadData: () => Promise<void>) => {
  const createStation = async (data: CreateStationPayload) => {
    await stationsService.create(data)
    trackEvent(ANALYTICS_EVENT.STATION_CREATED)
    await reloadData()
  }

  const createLine = async (data: CreateLinePayload) => {
    await linesService.create(data)
    trackEvent(ANALYTICS_EVENT.LINE_CREATED)
    await reloadData()
  }

  return { createStation, createLine }
}
