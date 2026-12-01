import type { MapObject, Point } from '@/types/metro'
import { isObjectClosed } from './objectSpec'

const average = (points: ReadonlyArray<Point>): Point => ({
  x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
  y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
})

/** Точка на середине длины ломаной. */
const midpointAlong = (points: ReadonlyArray<Point>): Point => {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  const half = lengths.reduce((sum, l) => sum + l, 0) / 2

  let walked = 0
  for (let i = 0; i < lengths.length; i++) {
    if (lengths[i] > 0 && walked + lengths[i] >= half) {
      const t = (half - walked) / lengths[i]
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * t,
        y: points[i].y + (points[i + 1].y - points[i].y) * t,
      }
    }
    walked += lengths[i]
  }

  return points[points.length - 1]
}

/** Опорная точка подписи: середина реки или центр контура парка и озера. */
export const getObjectCenter = (object: MapObject): Point | undefined => {
  if (object.points.length === 0) return undefined
  return isObjectClosed(object) ? average(object.points) : midpointAlong(object.points)
}
