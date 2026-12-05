import type { Point } from '@/types/metro'

export const buildStraightPath = (from: Point, to: Point): string =>
  `M ${from.x} ${from.y} L ${to.x} ${to.y}`
