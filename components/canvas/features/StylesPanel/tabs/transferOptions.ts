import { lineMarker, lineMarkerPair } from '@/components/canvas/shared/options/optionMarkers'
import type { DropdownOption } from '@/components/ui/Dropdown'
import type { TransferHub } from '@/src/lib/transfers/findTransferHubs'
import type { Line, Station, VisualTransfer } from '@/types/metro'

/** Возвращает название станции по id визуала (первой станции, если их несколько). */
export type VisualNamer = (visualId: string) => string

/** Возвращает линии, проходящие через визуал (без повторов). */
export type VisualLiner = (visualId: string) => Array<Line>

const HUB_LABEL_MAX_NAMES = 3

export const createVisualNamer =
  (
    visualToStations: Record<string, Array<string>>,
    stationsById: Record<string, Station>
  ): VisualNamer =>
  (visualId) => {
    const stationId = visualToStations[visualId]?.[0]
    return stationId ? (stationsById[stationId]?.name ?? '') : ''
  }

export const createVisualLiner =
  (
    visualToStations: Record<string, Array<string>>,
    stationsById: Record<string, Station>,
    linesById: Record<string, Line>
  ): VisualLiner =>
  (visualId) => {
    const lines = new Map<string, Line>()

    for (const stationId of visualToStations[visualId] ?? []) {
      const station = stationsById[stationId]
      const line = station ? linesById[station.line_id] : undefined
      if (line) lines.set(line.id, line)
    }

    return [...lines.values()]
  }

const mergeLines = (groups: ReadonlyArray<ReadonlyArray<Line>>): Array<Line> => {
  const merged = new Map<string, Line>()
  for (const group of groups) {
    for (const line of group) merged.set(line.id, line)
  }
  return [...merged.values()]
}

/** value: id перехода, label: «станция — станция», leading: значки линий обеих станций. */
export const buildTransferOptions = (
  transfers: ReadonlyArray<VisualTransfer>,
  nameOf: VisualNamer,
  linesOf: VisualLiner
): Array<DropdownOption<string>> =>
  transfers.map((transfer) => ({
    value: transfer.id,
    label: `${nameOf(transfer.from_visual_id)} — ${nameOf(transfer.to_visual_id)}`,
    leading: lineMarkerPair(linesOf(transfer.from_visual_id), linesOf(transfer.to_visual_id)),
  }))

/** value: ключ узла, label: первые станции узла, leading: значки всех линий узла. */
export const buildHubOptions = (
  hubs: ReadonlyArray<TransferHub>,
  nameOf: VisualNamer,
  linesOf: VisualLiner
): Array<DropdownOption<string>> =>
  hubs.map((hub) => {
    const names = hub.visualIds.map(nameOf)
    const rest = names.length - HUB_LABEL_MAX_NAMES
    const label = names.slice(0, HUB_LABEL_MAX_NAMES).join(', ')

    return {
      value: hub.key,
      label: rest > 0 ? `${label} +${rest}` : label,
      leading: lineMarker(mergeLines(hub.visualIds.map(linesOf))),
    }
  })
