'use client'

import { LABEL_FONT_FAMILY } from '@/components/canvas/shared/labelFont'
import {
  formatObjectLabel,
  OBJECT_LABEL_FONT_SIZE,
  OBJECT_LABEL_LINE_HEIGHT,
} from '@/components/canvas/shared/objectLabelStyle'
import { getObjectCenter } from '@/src/lib/objects/objectCenter'
import type { MapObject } from '@/types/metro'
import { Text } from 'react-konva'
import { LABEL_STROKE_WIDTH } from '../constants'
import { useObjectLabelInteraction } from '../hooks/useObjectLabelInteraction'
import { centerOnAnchor } from '../utils/centerOnAnchor'

interface MapObjectLabelProps {
  object: MapObject
  color: string
}

export const MapObjectLabel = ({ object, color }: MapObjectLabelProps) => {
  const center = getObjectCenter(object)
  const interactiveProps = useObjectLabelInteraction(object, center)

  if (!object.name || !center) return null

  const offset = object.labelOffset ?? { x: 0, y: 0 }

  return (
    <Text
      ref={(node) => centerOnAnchor(node)}
      x={center.x + offset.x}
      y={center.y + offset.y}
      text={formatObjectLabel(object.kind, object.name)}
      fontSize={OBJECT_LABEL_FONT_SIZE}
      lineHeight={OBJECT_LABEL_LINE_HEIGHT[object.kind]}
      fontFamily={LABEL_FONT_FAMILY}
      fill={color}
      stroke={color}
      strokeWidth={LABEL_STROKE_WIDTH}
      align="center"
      {...interactiveProps}
    />
  )
}
