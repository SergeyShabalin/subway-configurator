import type { VisualStationLink, VisualTransfer } from '@/types/metro'
import type {
  LineInput,
  LineRecord,
  LogicStationInput,
  SegmentInput,
  SegmentRecord,
  StationRecord,
  TransferInput,
  VisualRecord,
  VisualStationInput,
} from './types'

export const buildLineRecords = (lines: Record<string, LineInput>): Array<LineRecord> =>
  Object.values(lines).map((line) => ({
    id: String(line.id),
    name: line.name,
    color: line.color,
    is_circular: line.isCircular ? 1 : 0,
    type: line.type ?? 'subway',
    lineBadge: line.lineBadge,
    badgeOffsets: line.badgeOffsets,
    visualStationIds: line.visualStationIds ?? [],
    logicalStationIds: line.logicalStationIds ?? [],
  }))

export const buildStationRecords = (
  stations: Record<string, LogicStationInput>,
  lines: Record<string, LineInput>
): Array<StationRecord> => {
  const records: Array<StationRecord> = []
  const linesArray = Object.values(lines)

  for (const station of Object.values(stations)) {
    const line = linesArray.find((l) => l.logicalStationIds?.includes(String(station.id)))
    if (!line) {
      console.warn(`Station ${station.id} (${station.name}) skipped — no line found`)
      continue
    }
    records.push({
      id: String(station.id),
      name: station.name,
      line_id: String(line.id),
    })
  }

  return records
}

export const buildVisualRecords = (
  visuals: Record<string, VisualStationInput>
): Array<VisualRecord> =>
  Object.values(visuals).map((v) => ({
    id: String(v.id),
    x: v.x,
    y: v.y,
    labelOffset: {
      x: v.labelOffset?.x ?? 0,
      y: v.labelOffset?.y ?? -60,
    },
    is_transfer: v.connections.length > 1 ? 1 : 0,
    // Нет поля в файле: подпись показывается, в БД флаг не пишется
    ...(v.isLabelHidden === true ? { isLabelHidden: true } : {}),
  }))

export const buildLinkRecords = (
  visuals: Record<string, VisualStationInput>
): Array<VisualStationLink> => {
  const links: Array<VisualStationLink> = []

  for (const [visualId, visual] of Object.entries(visuals)) {
    for (const stationId of visual.connections) {
      links.push({
        id: `${visualId}:${stationId}`,
        visual_id: String(visualId),
        station_id: String(stationId),
      })
    }
  }

  return links
}

export const buildSegmentRecords = (
  segments: Record<string, SegmentInput>,
  lines: Record<string, LineInput>
): Array<SegmentRecord> =>
  Object.values(segments).map((s) => {
    const fromId = String(s.fromStationId)
    const toId = String(s.toStationId)

    let lineId = s.lineId ? String(s.lineId) : ''

    if (!lineId) {
      const line = Object.values(lines).find(
        (l) => l.logicalStationIds?.includes(fromId) && l.logicalStationIds?.includes(toId)
      )
      lineId = line ? String(line.id) : ''
    }

    return {
      id: String(s.id),
      from_station_id: fromId,
      to_station_id: toId,
      line_id: lineId,
      time_minutes: s.timeMinutes,
    }
  })

export const buildTransferRecords = (
  transfers: Record<string, TransferInput>
): Array<VisualTransfer> =>
  Object.values(transfers).map((tr) => ({
    id: String(tr.id),
    from_visual_id: String(tr.fromVisualId),
    to_visual_id: String(tr.toVisualId),
    time_minutes: Number(tr.timeMinutes) || 3,
    style: (tr.style as VisualTransfer['style']) ?? 'dashed',
  }))
