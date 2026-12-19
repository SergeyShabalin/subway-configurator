import type { Line, VisualStation } from '@/types/metro'

/**
 * Угол поворота капсулы в градусах: длинная ось перпендикулярна первой линии узла.
 * Направление линии берётся по соседним станциям (у конца линии — по одному соседу).
 * Если направления нет, капсула горизонтальна.
 */
export const getCapsuleRotation = (
  visualId: string,
  lines: ReadonlyArray<Line>,
  visuals: Record<string, VisualStation>
): number => {
  const self = visuals[visualId]
  if (!self) return 0

  for (const line of lines) {
    const ids = line.visualStationIds ?? []
    const index = ids.indexOf(visualId)
    if (index === -1) continue

    const isLoop = line.is_circular === 1
    const prevId = ids[index - 1] ?? (isLoop ? ids[ids.length - 1] : undefined)
    const nextId = ids[index + 1] ?? (isLoop ? ids[0] : undefined)
    const prev = (prevId && visuals[prevId]) || self
    const next = (nextId && visuals[nextId]) || self

    const dx = next.x - prev.x
    const dy = next.y - prev.y
    if (Math.hypot(dx, dy) < 1e-6) continue

    const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90
    // Округление держит пропс стабильным для memo
    return Math.round(angle * 10) / 10
  }

  return 0
}
