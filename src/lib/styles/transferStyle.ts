import { resolveLineValue, type LineValues, type LineValueSpec } from './lineValue'

/** Множитель толщины перехода (×1 — по умолчанию). */
export const TRANSFER_WIDTH_SPEC: LineValueSpec = { min: 0.5, max: 3, step: 0.1, fallback: 1 }

/** Отступ контура скруглённого узла от маркеров станций, в координатах сцены. */
export const HUB_PADDING_SPEC: LineValueSpec = { min: 0, max: 30, step: 1, fallback: 6 }

export const resolveTransferWidthScale = (
  values: LineValues | undefined,
  transferId: string
): number => resolveLineValue(TRANSFER_WIDTH_SPEC, values, transferId)
