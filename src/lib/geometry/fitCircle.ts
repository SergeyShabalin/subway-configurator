import type { Point } from '@/types/metro'

export interface Circle {
  center: Point
  radius: number
}

const DEGENERATE_EPSILON = 1e-9
const MAX_RADIUS = 1e5

/**
 * Окружность, наименее отклоняющаяся от точек (метод Каса).
 * Для трёх точек это описанная окружность.
 * null, если точек меньше трёх или они лежат почти на одной прямой.
 */
export const fitCircle = (points: ReadonlyArray<Point>): Circle | null => {
  const count = points.length
  if (count < 3) return null

  // Считаем относительно среднего положения: так вычисления устойчивее
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / count
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / count

  let suu = 0
  let suv = 0
  let svv = 0
  let suuu = 0
  let svvv = 0
  let suvv = 0
  let svuu = 0

  for (const point of points) {
    const u = point.x - meanX
    const v = point.y - meanY
    suu += u * u
    suv += u * v
    svv += v * v
    suuu += u * u * u
    svvv += v * v * v
    suvv += u * v * v
    svuu += v * u * u
  }

  const determinant = suu * svv - suv * suv
  if (determinant <= DEGENERATE_EPSILON * (suu + svv) ** 2) return null

  const rightU = (suuu + suvv) / 2
  const rightV = (svvv + svuu) / 2
  const centerU = (rightU * svv - rightV * suv) / determinant
  const centerV = (rightV * suu - rightU * suv) / determinant

  const radius = Math.sqrt(centerU ** 2 + centerV ** 2 + (suu + svv) / count)
  if (!Number.isFinite(radius) || radius > MAX_RADIUS) return null

  return { center: { x: meanX + centerU, y: meanY + centerV }, radius }
}
