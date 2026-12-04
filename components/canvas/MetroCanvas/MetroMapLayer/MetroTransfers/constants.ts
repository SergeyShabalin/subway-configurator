import type { VisualTransfer } from '@/types/metro'
import { TRANSFER_STATION_STROKE_WIDTH } from '../MetroStations/StationCircle/constants'

export const FALLBACK_COLOR = '#94a3b8'

export type TransferStyle = NonNullable<VisualTransfer['style']>

export const DASH_PATTERN: Record<TransferStyle, Array<number> | undefined> = {
  dashed: [6, 6],
  dotted: [1.5, 5],
  solid: undefined,
  bridge: undefined,
}

/** Толщины перехода при множителе ×1: подложка, сама линия и зона клика. */
export const TRANSFER_OUTLINE_WIDTH = 5
export const TRANSFER_LINE_WIDTH = 3
export const TRANSFER_HIT_WIDTH = 20

/**
 * Мост и кольцо узла: толщина как у обводки станции пересадки, чтобы стыки с маркерами
 * выглядели ровно. Если связка кажется тонкой или толстой, меняйте CONNECTOR_WIDTH.
 */
export const CONNECTOR_WIDTH = TRANSFER_STATION_STROKE_WIDTH
/** Насколько подложка шире связки (в сумме с обеих сторон). */
export const CONNECTOR_OUTLINE_EXTRA = 2
/** Светлая середина моста. */
export const CONNECTOR_CORE_WIDTH = Math.max(1, CONNECTOR_WIDTH / 4)
export const CONNECTOR_CORE_COLOR = '#ffffff'
