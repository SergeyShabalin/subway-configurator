import { fitCircle, type Circle } from '@/src/lib/geometry/fitCircle'
import type { Point, VisualTransfer } from '@/types/metro'
import { bezierToPath, type BezierSegment } from '../../MetroLines/geometry/bezier'
import { buildArcBezier } from '../../MetroLines/geometry/buildArcBezier'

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

/** Смесь прямой и дуги: при `weight` 0 прямая, при 1 дуга, больше 1 дуга выгибается сильнее. */
const blend = (line: BezierSegment, arc: BezierSegment, weight: number): BezierSegment => ({
  p0: lerp(line.p0, arc.p0, weight),
  p1: lerp(line.p1, arc.p1, weight),
  p2: lerp(line.p2, arc.p2, weight),
  p3: lerp(line.p3, arc.p3, weight),
})

const angleAround = (center: Point, point: Point): number =>
  Math.atan2(point.y - center.y, point.x - center.x)

const pieceToPath = ({ p0, p1, p2, p3 }: BezierSegment, isFirst: boolean): string =>
  `${isFirst ? `M ${p0.x} ${p0.y} ` : ''}C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`

/** Путь по часовой стрелке от `from` к `to`: дуга окружности, ослабленная кривизной до прямой. */
const buildArcPath = (from: Point, to: Point, circle: Circle, curvature: number): string => {
  if (curvature === 0) return bezierToPath(lineBezier(from, to))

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

interface HubTransferPathsParams {
  /** Переходы узла */
  transfers: ReadonlyArray<Pick<VisualTransfer, 'id' | 'from_visual_id' | 'to_visual_id'>>
  /** Станции узла */
  visualIds: ReadonlyArray<string>
  visuals: Record<string, Point>
  /** Множитель кривизны: 0 — прямые, ×1 — дуги окружности через станции */
  curvature: number
}

/**
 * Пути переходов скруглённого узла по id перехода: каждый переход между соседними
 * по окружности станциями идёт по её дуге. Диагонали узла и вырожденное расположение
 * (станции почти на одной прямой) в результат не попадают и рисуются прямыми.
 * Для трёх станций дуги проходят точно через них, для четырёх и больше окружность
 * подбирается по всем станциям, и концы дуг могут чуть отходить от маркеров.
 */
export const buildHubTransferPaths = ({
  transfers,
  visualIds,
  visuals,
  curvature,
}: HubTransferPathsParams): Record<string, string> => {
  const circle = fitCircle(visualIds.map((id) => visuals[id]))
  if (!circle) return {}

  const ring = [...visualIds].sort(
    (a, b) => angleAround(circle.center, visuals[a]) - angleAround(circle.center, visuals[b])
  )
  const indexOf = new Map(ring.map((id, index) => [id, index]))
  const paths: Record<string, string> = {}

  for (const transfer of transfers) {
    const from = indexOf.get(transfer.from_visual_id)
    const to = indexOf.get(transfer.to_visual_id)
    if (from === undefined || to === undefined) continue

    const fromPoint = visuals[transfer.from_visual_id]
    const toPoint = visuals[transfer.to_visual_id]

    if (to === (from + 1) % ring.length) {
      paths[transfer.id] = buildArcPath(fromPoint, toPoint, circle, curvature)
    } else if (from === (to + 1) % ring.length) {
      paths[transfer.id] = buildArcPath(toPoint, fromPoint, circle, curvature)
    }
  }

  return paths
}
