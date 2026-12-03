import type { DropdownOption } from '@/components/ui/Dropdown'
import type { TransferHub } from '@/src/lib/transfers/findTransferHubs'
import type { Station, VisualTransfer } from '@/types/metro'

/** Возвращает название станции по id визуала (первой станции, если их несколько). */
export type VisualNamer = (visualId: string) => string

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

export const buildTransferOptions = (
  transfers: ReadonlyArray<VisualTransfer>,
  nameOf: VisualNamer
): Array<DropdownOption<string>> =>
  transfers.map((transfer) => ({
    value: transfer.id,
    label: `${nameOf(transfer.from_visual_id)} — ${nameOf(transfer.to_visual_id)}`,
  }))

export const buildHubOptions = (
  hubs: ReadonlyArray<TransferHub>,
  nameOf: VisualNamer
): Array<DropdownOption<string>> =>
  hubs.map((hub) => {
    const names = hub.visualIds.map(nameOf)
    const rest = names.length - HUB_LABEL_MAX_NAMES
    const label = names.slice(0, HUB_LABEL_MAX_NAMES).join(', ')

    return { value: hub.key, label: rest > 0 ? `${label} +${rest}` : label }
  })
