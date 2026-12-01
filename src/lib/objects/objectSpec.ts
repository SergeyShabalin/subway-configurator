import type { LineValueSpec } from '@/src/lib/styles/lineValue'
import type { MapObject, MapObjectKind } from '@/types/metro'

export const OBJECT_KINDS: ReadonlyArray<MapObjectKind> = ['river', 'park']

/** Толщина: у реки это ширина русла, у парка и озера — контур заливки. */
export const OBJECT_WIDTH_SPEC: Record<MapObjectKind, LineValueSpec> = {
  river: { min: 4, max: 80, step: 1, fallback: 16 },
  park: { min: 0, max: 40, step: 1, fallback: 6 },
}

/** Меньше точек замкнуть контур нельзя: объект остаётся линией. */
export const MIN_CLOSED_POINTS = 3

export const isObjectClosed = ({
  kind,
  isClosed,
  points,
}: Pick<MapObject, 'kind' | 'isClosed' | 'points'>): boolean =>
  (kind === 'park' || isClosed) && points.length >= MIN_CLOSED_POINTS
