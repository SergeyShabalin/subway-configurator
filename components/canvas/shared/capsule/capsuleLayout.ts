import { CAPSULE_DOT_GAP } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroStations/StationCircle/constants'
import type { Point } from '@/types/metro'

/**
 * Сдвиг центра точки капсулы относительно центра узла (координаты сцены).
 * Точки стоят в ряд вдоль длинной оси капсулы, повёрнутой на `rotationDeg`.
 * Формулы совпадают с отрисовкой в StationCapsule.
 */
export const getCapsuleDotShift = (
  dotIndex: number,
  dotCount: number,
  rotationDeg: number,
  sizeScale: number
): Point => {
  const distance = (dotIndex - (dotCount - 1) / 2) * CAPSULE_DOT_GAP * sizeScale
  const angle = (rotationDeg * Math.PI) / 180
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance }
}
