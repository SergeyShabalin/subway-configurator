import type { LineValueSpec } from '@/src/lib/styles/lineValue'

export const RIVER_WIDTH_SPEC: LineValueSpec = { min: 4, max: 80, step: 1, fallback: 16 }

/** Меньше точек замкнуть контур нельзя: река остаётся линией. */
export const MIN_CLOSED_POINTS = 3
