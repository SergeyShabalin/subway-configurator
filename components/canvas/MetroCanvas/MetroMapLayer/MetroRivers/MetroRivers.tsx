'use client'

import { CANVAS_WATER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { useMetroStore } from '@/store'
import type { River } from '@/types/metro'
import { Path } from 'react-konva'
import { buildRiverPath, buildRiverSegments, isRiverClosed } from './riverPath'

const RiverShape = ({ river, color }: { river: River; color: string }) => {
  const segments = buildRiverSegments(river.points, river.isClosed)
  if (segments.length === 0) return null

  const closed = isRiverClosed(river.points.length, river.isClosed)

  return (
    <Path
      data={buildRiverPath(segments, closed)}
      stroke={color}
      strokeWidth={river.width}
      fill={closed ? color : undefined}
      lineCap="round"
      lineJoin="round"
      perfectDrawEnabled={false}
      listening={false}
    />
  )
}

/** Вода: самый нижний слой карты, не интерактивный. */
export const MetroRivers = () => {
  const { theme } = useTheme()
  const rivers = useMetroStore((state) => state.rivers)
  const color = CANVAS_WATER_COLOR[theme]

  return (
    <>
      {rivers.map((river) => (
        <RiverShape key={river.id} river={river} color={color} />
      ))}
    </>
  )
}
