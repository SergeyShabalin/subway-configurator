import { clampLineValue } from '@/src/lib/styles/lineValue'
import type { Point, River } from '@/types/metro'
import { RIVER_WIDTH_SPEC } from './riverSpec'

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

const sanitizePoint = (raw: unknown): Point | undefined =>
  isObject(raw) && isFiniteNumber(raw.x) && isFiniteNumber(raw.y)
    ? { x: raw.x, y: raw.y }
    : undefined

const sanitizeRiver = (raw: unknown, fallbackId: string): River | undefined => {
  if (!isObject(raw)) return undefined

  const points = Array.isArray(raw.points)
    ? raw.points.flatMap((p) => {
        const point = sanitizePoint(p)
        return point ? [point] : []
      })
    : []

  return {
    id: raw.id === undefined || raw.id === null ? fallbackId : String(raw.id),
    name: typeof raw.name === 'string' ? raw.name : '',
    points,
    width: isFiniteNumber(raw.width)
      ? clampLineValue(RIVER_WIDTH_SPEC, raw.width)
      : RIVER_WIDTH_SPEC.fallback,
    isClosed: raw.isClosed === true,
  }
}

/** Принимает объект по id (формат JSON) или массив; невалидные записи пропускает. */
export const sanitizeRivers = (raw: unknown): Array<River> => {
  const entries: Array<[string, unknown]> = Array.isArray(raw)
    ? raw.map((value, index) => [String(index), value])
    : isObject(raw)
      ? Object.entries(raw)
      : []

  return entries.flatMap(([key, value]) => {
    const river = sanitizeRiver(value, key)
    return river ? [river] : []
  })
}
