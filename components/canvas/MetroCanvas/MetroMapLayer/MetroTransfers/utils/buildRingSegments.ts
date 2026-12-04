import { fitCircle, type Circle } from '@/src/lib/geometry/fitCircle'
import type { Point } from '@/types/metro'
import { bezierToPath, type BezierSegment } from '../../MetroLines/geometry/bezier'
import { buildArcBezier } from '../../MetroLines/geometry/buildArcBezier'

/** Участок кольца между двумя соседними станциями узла. */
export interface RingSegment<T extends Point> {
  /** SVG-путь участка */
  data: string
  from: T
  to: T
}

const FULL_TURN = Math.PI * 2
/** Дуга длиннее режется на части: кубическая кривая Безье точна для дуги до 90°. */
const MAX_PIECE_ANGLE = Math.PI / 2

const lerp = (a: Point, b: Point, t: number): Point => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
})

const lineBezier = (from: Point, to: Point): BezierSegment => ({
  p0: from,
  p1: lerp(from, to, 1 / 3),
  p2: lerp(from, to, 2 / 3),
  p3: to,
})

/** Смесь прямой и дуги: при `weight` 0 получается прямая, при 1 дуга, больше 1 дуга выгибается сильнее. */
const blend = (line: BezierSegment, arc: BezierSegment, weight: number): BezierSegment => ({
  p0: lerp(line.p0, arc.p0, weight),
  p1: lerp(line.p1, arc.p1, weight),
  p2: lerp(line.p2, arc.p2, weight),
  p3: lerp(line.p3, arc.p3, weight),
})

const angleAround = (center: Point, point: Point): number =>
  Math.atan2(point.y - center.y, point.x - center.x)

const centroid = (points: ReadonlyArray<Point>): Point => ({
  x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
  y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
})

const pieceToPath = ({ p0, p1, p2, p3 }: BezierSegment, isFirst: boolean): string =>
  `${isFirst ? `M ${p0.x} ${p0.y} ` : ''}C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`

/** Путь между двумя станциями: дуга окружности, ослабленная кривизной до прямой. */
const buildPath = (from: Point, to: Point, circle: Circle | null, curvature: number): string => {
  if (!circle || curvature === 0) return bezierToPath(lineBezier(from, to))

  const { center, radius } = circle
  const start = angleAround(center, from)
  const span = (angleAround(center, to) - start + FULL_TURN) % FULL_TURN
  const pieces = Math.max(1, Math.ceil(span / MAX_PIECE_ANGLE))
  const step = span / pieces

  return Array.from({ length: pieces }, (_, index) => {
    const arc = buildArcBezier(center, radius, start + step * index, step)
    const line = lineBezier(lerp(from, to, index / pieces), lerp(from, to, (index + 1) / pieces))

    return pieceToPath(blend(line, arc, curvature), index === 0)
  }).join(' ')
}

/**
 * Кольцо узла пересадок: окружность через станции (для трёх точек описанная),
 * хорды при кривизне 0 и прямые, если станции лежат на одной линии.
 * Станции обходятся по часовой стрелке вокруг центра окружности.
 */
export const buildRingSegments = <T extends Point>(
  nodes: ReadonlyArray<T>,
  curvature: number
): Array<RingSegment<T>> => {
  const circle = fitCircle(nodes)
  const center = circle?.center ?? centroid(nodes)
  const ordered = [...nodes].sort((a, b) => angleAround(center, a) - angleAround(center, b))

  return ordered.map((from, index) => {
    const to = ordered[(index + 1) % ordered.length]
    return { from, to, data: buildPath(from, to, circle, curvature) }
  })
}
