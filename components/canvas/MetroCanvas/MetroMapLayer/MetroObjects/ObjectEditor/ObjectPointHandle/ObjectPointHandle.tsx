import type { Point } from '@/types/metro'
import { Circle } from 'react-konva'
import { setCursor, stopBubble } from '../../utils/konvaEvents'
import { POINT_RADIUS, POINT_STROKE_WIDTH } from '../constants'
import type { ObjectPointerEvent } from '../types'

interface ObjectPointHandleProps {
  index: number
  point: Point
  color: string
  onMove: (index: number, point: Point) => void
  onRemove: (index: number) => void
}

export const ObjectPointHandle = ({
  index,
  point,
  color,
  onMove,
  onRemove,
}: ObjectPointHandleProps) => {
  const handleRemove = (e: ObjectPointerEvent) => {
    stopBubble(e)
    onRemove(index)
  }

  return (
    <Circle
      x={point.x}
      y={point.y}
      radius={POINT_RADIUS}
      fill="#ffffff"
      stroke={color}
      strokeWidth={POINT_STROKE_WIDTH}
      draggable
      onDragMove={(e) => onMove(index, { x: e.target.x(), y: e.target.y() })}
      onClick={stopBubble}
      onTap={stopBubble}
      onDblClick={handleRemove}
      onDblTap={handleRemove}
      onMouseEnter={(e) => setCursor(e, 'move')}
      onMouseLeave={(e) => setCursor(e, 'default')}
    />
  )
}
