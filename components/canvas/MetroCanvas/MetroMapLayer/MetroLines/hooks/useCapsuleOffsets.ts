import { useMetroStations } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroStations/hooks'
import { getCapsuleRotation } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroStations/StationCircle/helpers/getCapsuleRotation'
import { getCapsuleDotShift } from '@/components/canvas/shared/capsule/capsuleLayout'
import { findStationStyle, resolveStationStyle } from '@/src/lib/styles/stationStyle'
import { useMetroStore } from '@/store'
import type { Point, VisualStation } from '@/types/metro'
import { useMemo } from 'react'

/** lineId -> visualId -> сдвиг точки прохождения линии через узел */
export type CapsuleOffsets = Record<string, Record<string, Point>>

/**
 * Для узлов с включённой капсулой каждая линия проходит через свою точку капсулы,
 * а не через центр узла.
 */
export const useCapsuleOffsets = (visuals: Record<string, VisualStation>): CapsuleOffsets => {
  const lines = useMetroStore((state) => state.lines)
  const stationStyles = useMetroStore((state) => state.styles.stations)
  const { appearanceByVisual } = useMetroStations(null)

  return useMemo(() => {
    const result: CapsuleOffsets = {}

    for (const visual of Object.values(visuals)) {
      if (!visual?.id) continue

      const appearance = appearanceByVisual[visual.id]
      const colors = appearance?.colors ?? []
      if (!appearance?.isMultiLine || colors.length < 2) continue

      const style = findStationStyle(stationStyles, appearance.lineIds, 'multiLine')
      if (!style?.isCapsule) continue

      const { sizeScale } = resolveStationStyle(style)
      const rotation = getCapsuleRotation(visual.id, lines, visuals)

      for (const line of lines) {
        if (!appearance.lineIds.includes(line.id)) continue

        // Порядок точек в капсуле совпадает с порядком colors
        const dotIndex = colors.indexOf(line.color)
        if (dotIndex === -1) continue

        const lineOffsets = (result[line.id] ??= {})
        lineOffsets[visual.id] = getCapsuleDotShift(dotIndex, colors.length, rotation, sizeScale)
      }
    }

    return result
  }, [visuals, lines, stationStyles, appearanceByVisual])
}
