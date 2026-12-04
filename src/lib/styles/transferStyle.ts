import { resolveLineValue, type LineValues, type LineValueSpec } from './lineValue'

/** Множитель толщины (×1 — по умолчанию): для переходов и для колец узлов. */
export const TRANSFER_WIDTH_SPEC: LineValueSpec = { min: 0.5, max: 3, step: 0.1, fallback: 1 }

export const resolveTransferWidthScale = (
  values: LineValues | undefined,
  transferId: string
): number => resolveLineValue(TRANSFER_WIDTH_SPEC, values, transferId)
