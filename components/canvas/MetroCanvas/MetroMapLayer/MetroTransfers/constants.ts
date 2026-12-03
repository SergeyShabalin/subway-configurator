import type { VisualTransfer } from '@/types/metro'
import {
  MULTI_LINE_BASE_RADIUS,
  TRANSFER_STATION_RADIUS,
  TRANSFER_STATION_STROKE_WIDTH,
} from '../MetroStations/StationCircle/constants'

export const FALLBACK_COLOR = '#94a3b8'

export type TransferStyle = NonNullable<VisualTransfer['style']>

export const DASH_PATTERN: Record<TransferStyle, Array<number> | undefined> = {
  dashed: [6, 6],
  dotted: [1.5, 5],
  solid: undefined,
}

/** Толщины перехода при множителе ×1: подложка, сама линия и зона клика. */
export const TRANSFER_OUTLINE_WIDTH = 5
export const TRANSFER_LINE_WIDTH = 3
export const TRANSFER_HIT_WIDTH = 20

/** Скруглённый узел: контур обходит самые крупные маркеры узла, обводка как у станции пересадки. */
export const HUB_BASE_RADIUS = Math.max(TRANSFER_STATION_RADIUS, MULTI_LINE_BASE_RADIUS)
export const HUB_STROKE_WIDTH = TRANSFER_STATION_STROKE_WIDTH
