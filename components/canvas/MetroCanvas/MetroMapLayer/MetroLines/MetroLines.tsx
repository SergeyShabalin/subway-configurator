'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { CANVAS_HOVER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { resolveLineCurvature } from '@/src/lib/styles/lineCurvature'
import { resolveLineWidthScale } from '@/src/lib/styles/lineWidth'
import { useMetroStore } from '@/store'
import type { LineType } from '@/types/metro'
import { memo, useMemo } from 'react'
import { buildSegments, type Segment } from './helpers/buildSegments'
import { useCapsuleOffsets } from './hooks/useCapsuleOffsets'
import { useLineDrag } from './hooks/useLineDrag'
import { useMetroLines } from './hooks/useMetroLines'
import { SegmentPath } from './SegmentPath/SegmentPath'
import type { MetroLinesProps } from './types'

interface SegmentItem {
  segment: Segment
  lineId: string
  lineType: LineType
  color: string
  isDimmed: boolean
  lineBadge?: string
}

const byType = (a: SegmentItem, b: SegmentItem) =>
  Number(a.lineType === 'commuter_rail') - Number(b.lineType === 'commuter_rail')

/**
 * Построение геометрии дорогое, поэтому useMemo здесь оправдан.
 * Кривизна и сдвиги капсул меняют геометрию и входят в зависимости, толщина — нет.
 */
const useSegmentItems = (
  visuals: MetroLinesProps['visuals'],
  routeKeys: Set<string> | undefined
): Array<SegmentItem> => {
  const { lineData } = useMetroLines()
  const lineCurvature = useMetroStore((state) => state.styles.lineCurvature)
  const capsuleOffsets = useCapsuleOffsets(visuals)

  return useMemo(() => {
    const items: Array<SegmentItem> = []

    for (const line of lineData) {
      const segments = buildSegments(
        line.id,
        line.visualStationIds,
        line.isCircular,
        visuals,
        line.circle,
        resolveLineCurvature(lineCurvature, line.id),
        capsuleOffsets[line.id]
      )
      for (const segment of segments) {
        items.push({
          segment,
          lineId: String(line.id),
          lineType: line.type ?? 'subway',
          color: line.color,
          lineBadge: line.lineBadge,
          isDimmed: routeKeys ? !routeKeys.has(segment.key) : false,
        })
      }
    }

    items.sort(byType)

    if (routeKeys) {
      const dimmed = items.filter((i) => i.isDimmed).sort(byType)
      const active = items.filter((i) => !i.isDimmed).sort(byType)
      return [...dimmed, ...active]
    }

    return items
  }, [lineData, visuals, routeKeys, lineCurvature, capsuleOffsets])
}

export const MetroLines = memo(({ visuals, lineRef, onSegmentClick }: MetroLinesProps) => {
  const { theme } = useTheme()
  const route = useRoute()
  const movableLineId = useMetroStore((state) => state.movableLineId)
  const lineWidths = useMetroStore((state) => state.styles.lineWidths)
  const { startDrag } = useLineDrag()
  const dimmedColor = CANVAS_DIMMED_COLOR[theme]
  const hoverColor = CANVAS_HOVER_COLOR[theme]

  const items = useSegmentItems(visuals, route?.segmentKeys)
  return (
    <>
      {items.map(({ segment, lineId, lineType, color, isDimmed }) => (
        <SegmentPath
          key={segment.key}
          segment={segment}
          lineId={lineId}
          lineType={lineType}
          color={isDimmed ? dimmedColor : color}
          hoverColor={hoverColor}
          widthScale={resolveLineWidthScale(lineWidths, lineId)}
          isDimmed={isDimmed}
          isMovable={lineId === movableLineId}
          lineRef={lineRef}
          onSegmentClick={onSegmentClick}
          onLineDragStart={startDrag}
        />
      ))}
    </>
  )
})

MetroLines.displayName = 'MetroLines'
