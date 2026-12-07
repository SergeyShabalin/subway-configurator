'use client'

import { isObjectClosed } from '@/src/lib/objects/objectSpec'
import type { MapObject } from '@/types/metro'
import { Path } from 'react-konva'
import { buildObjectPath, buildObjectSegments } from '../utils/objectPath'
import { OPEN_SHAPE_MIN_STROKE } from './constants'

interface ObjectShapeProps {
  object: MapObject
  color: string
}

export const ObjectShape = ({ object, color }: ObjectShapeProps) => {
  const closed = isObjectClosed(object)
  const segments = buildObjectSegments(object.points, closed)
  if (segments.length === 0) return null

  return (
    <Path
      data={buildObjectPath(segments, closed)}
      stroke={color}
      strokeWidth={closed ? object.width : Math.max(object.width, OPEN_SHAPE_MIN_STROKE)}
      fill={closed ? color : undefined}
      lineCap="round"
      lineJoin="round"
      perfectDrawEnabled={false}
      listening={false}
    />
  )
}
