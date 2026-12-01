import { clampLineValue } from '@/src/lib/styles/lineValue'
import type { MapObject, MapObjectKind, Point } from '@/types/metro'
import { OBJECT_KINDS, OBJECT_WIDTH_SPEC } from './objectSpec'

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

const sanitizePoint = (raw: unknown): Point | undefined =>
  isObject(raw) && isFiniteNumber(raw.x) && isFiniteNumber(raw.y)
    ? { x: raw.x, y: raw.y }
    : undefined

const sanitizeKind = (raw: unknown, fallback: MapObjectKind): MapObjectKind =>
  OBJECT_KINDS.find((kind) => kind === raw) ?? fallback

const sanitizeObject = (
  raw: unknown,
  fallbackId: string,
  fallbackKind: MapObjectKind
): MapObject | undefined => {
  if (!isObject(raw)) return undefined

  const kind = sanitizeKind(raw.kind, fallbackKind)
  const points = Array.isArray(raw.points)
    ? raw.points.flatMap((p) => {
        const point = sanitizePoint(p)
        return point ? [point] : []
      })
    : []
  const labelOffset = sanitizePoint(raw.labelOffset)

  return {
    id: raw.id === undefined || raw.id === null ? fallbackId : String(raw.id),
    kind,
    name: typeof raw.name === 'string' ? raw.name : '',
    points,
    width: isFiniteNumber(raw.width)
      ? clampLineValue(OBJECT_WIDTH_SPEC[kind], raw.width)
      : OBJECT_WIDTH_SPEC[kind].fallback,
    isClosed: kind === 'park' || raw.isClosed === true,
    ...(labelOffset && { labelOffset }),
  }
}

/**
 * Принимает объект по id (формат JSON) или массив; невалидные записи пропускает.
 * @param fallbackKind вид для записей без поля `kind` (старый блок `rivers` — это реки).
 */
export const sanitizeObjects = (
  raw: unknown,
  fallbackKind: MapObjectKind = 'river'
): Array<MapObject> => {
  const entries: Array<[string, unknown]> = Array.isArray(raw)
    ? raw.map((value, index) => [String(index), value])
    : isObject(raw)
      ? Object.entries(raw)
      : []

  return entries.flatMap(([key, value]) => {
    const object = sanitizeObject(value, key, fallbackKind)
    return object ? [object] : []
  })
}
