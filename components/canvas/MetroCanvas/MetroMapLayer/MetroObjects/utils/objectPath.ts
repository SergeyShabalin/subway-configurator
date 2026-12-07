import type { Point } from '@/types/metro'
import type { BezierSegment } from '../../MetroLines/geometry/bezier'
//TODO вынести BezierSegment в shared
import { buildBezier } from '../../MetroLines/geometry/buildBezier'

export interface ObjectSegment {
  /** Индекс точки, с которой начинается сегмент */
  index: number
  bezier: BezierSegment
}

/** Сегменты строятся тем же `buildBezier`, что и линии метро, поэтому изгибы выглядят одинаково. */
export const buildObjectSegments = (
  points: ReadonlyArray<Point>,
  closed: boolean
): Array<ObjectSegment> => {
  const count = points.length
  if (count < 2) return []

  const segmentCount = closed ? count : count - 1

  const at = (i: number): Point =>
    closed ? points[(i + count) % count] : points[Math.min(Math.max(i, 0), count - 1)]

  return Array.from({ length: segmentCount }, (_, i) => ({
    index: i,
    bezier: buildBezier(at(i - 1), at(i), at(i + 1), at(i + 2)),
  }))
}

const curveTo = ({ p1, p2, p3 }: BezierSegment) =>
  `C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`

/** Непрерывный контур одним подпутём: нужен для заливки. */
export const buildObjectPath = (
  segments: ReadonlyArray<ObjectSegment>,
  closed: boolean
): string => {
  if (segments.length === 0) return ''

  const { p0 } = segments[0].bezier
  const curves = segments.map((s) => curveTo(s.bezier)).join(' ')
  return `M ${p0.x} ${p0.y} ${curves}${closed ? ' Z' : ''}`
}
