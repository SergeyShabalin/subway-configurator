import { linesRepo } from '@/src/lib/indexeddb/repositories/lines.repository'
import { objectsRepo } from '@/src/lib/indexeddb/repositories/objects.repository'
import { segmentsRepo } from '@/src/lib/indexeddb/repositories/segments.repository'
import { settingsRepo } from '@/src/lib/indexeddb/repositories/settings.repository'
import { stationsRepo } from '@/src/lib/indexeddb/repositories/stations.repository'
import { visualStationLinksRepo } from '@/src/lib/indexeddb/repositories/visual-station-links.repository'
import { visualTransfersRepo } from '@/src/lib/indexeddb/repositories/visual-transfers.repository'
import { visualsRepo } from '@/src/lib/indexeddb/repositories/visuals.repository'
import { sanitizeObjects } from '@/src/lib/objects/sanitizeObjects'
import { sanitizeStyles } from '@/src/lib/styles/sanitizeStyles'
import {
  buildLineRecords,
  buildLinkRecords,
  buildSegmentRecords,
  buildStationRecords,
  buildTransferRecords,
  buildVisualRecords,
} from './buildRecords'
import type { ImportSummary, MetroDataInput } from './types'
import { parseMetroData } from './validateMetroData'

/** Заменяет всё содержимое IndexedDB данными карты. Данные должны пройти `parseMetroData`. */
export const saveMetroData = async (data: MetroDataInput): Promise<ImportSummary> => {
  const lines = buildLineRecords(data.lines)
  await linesRepo.clear()
  await linesRepo.saveMany(lines)

  const stations = buildStationRecords(data.logic.stations, data.lines)
  await stationsRepo.clear()
  await stationsRepo.saveMany(stations)

  const visuals = buildVisualRecords(data.visuals.stations)
  await visualsRepo.clear()
  await visualsRepo.saveMany(visuals)

  const links = buildLinkRecords(data.visuals.stations)
  await visualStationLinksRepo.clear()
  await visualStationLinksRepo.saveMany(links)

  const segments = buildSegmentRecords(data.logic.segments, data.lines)
  await segmentsRepo.clear()
  await segmentsRepo.saveMany(segments)

  const transfers = buildTransferRecords(data.connections?.visualTransfers ?? {})
  await visualTransfersRepo.clear()
  await visualTransfersRepo.saveMany(transfers)

  // Старые файлы без блока objects дают карту без рек и парков;
  // блок rivers прежнего формата читается как реки
  await objectsRepo.clear()
  await objectsRepo.saveMany([
    ...sanitizeObjects(data.objects),
    ...sanitizeObjects(data.rivers, 'river'),
  ])

  // Старые файлы без блока styles дают пустые стили, то есть значения темы
  await settingsRepo.clear()
  await settingsRepo.saveStyles(sanitizeStyles(data.styles))

  return { lines: lines.length, stations: stations.length, visuals: visuals.length }
}

/** Проверка и сохранение за один вызов, для источников без промежуточного статуса. */
export const importMetroJson = async (raw: unknown): Promise<ImportSummary> =>
  saveMetroData(parseMetroData(raw))
