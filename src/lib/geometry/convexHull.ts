import type { Point } from '@/types/metro'

const cross = (o: Point, a: Point, b: Point): number =>
  (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x)

const buildHalf = (sorted: ReadonlyArray<Point>): Array<Point> => {
  const half: Array<Point> = []

  for (const point of sorted) {
    while (half.length >= 2 && cross(half[half.length - 2], half[half.length - 1], point) <= 0) {
      half.pop()
    }
    half.push(point)
  }

  half.pop()
  return half
}

/**
 * Выпуклая оболочка (алгоритм Эндрю). Коллинеарные точки отбрасываются.
 * Порядок обхода: на экране (ось Y вниз) по часовой стрелке.
 */
export const convexHull = (points: ReadonlyArray<Point>): Array<Point> => {
  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y)
  if (sorted.length < 3) return sorted

  return [...buildHalf(sorted), ...buildHalf([...sorted].reverse())]
}
