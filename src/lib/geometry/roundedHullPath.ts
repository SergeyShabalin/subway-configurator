import type { Point } from '@/types/metro'
import { convexHull } from './convexHull'

const fmt = (value: number): number => Number(value.toFixed(2))

/** Внешняя нормаль ребра длиной `radius`; null, если точки совпадают. */
const outwardNormal = (from: Point, to: Point, radius: number): Point | null => {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.hypot(dx, dy)
  if (length === 0) return null

  return { x: (dy / length) * radius, y: (-dx / length) * radius }
}

const shifted = (point: Point, offset: Point): string =>
  `${fmt(point.x + offset.x)} ${fmt(point.y + offset.y)}`

/**
 * SVG-путь контура на расстоянии `radius` от выпуклой оболочки точек:
 * прямые участки вдоль рёбер и дуги вокруг вершин. Для двух точек получается «капсула».
 * Пустая строка, если контур построить нельзя.
 */
export const buildRoundedHullPath = (points: ReadonlyArray<Point>, radius: number): string => {
  const hull = convexHull(points)
  const count = hull.length
  if (count < 2 || radius <= 0) return ''

  const normals: Array<Point> = []
  for (let i = 0; i < count; i++) {
    const normal = outwardNormal(hull[i], hull[(i + 1) % count], radius)
    if (!normal) return ''
    normals.push(normal)
  }

  const arc = `A ${radius} ${radius} 0 0 1`
  const commands = [`M ${shifted(hull[0], normals[0])}`]

  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count
    commands.push(`L ${shifted(hull[next], normals[i])}`)
    commands.push(`${arc} ${shifted(hull[next], normals[next])}`)
  }

  commands.push('Z')
  return commands.join(' ')
}
