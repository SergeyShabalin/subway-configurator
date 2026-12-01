import type { Point } from '@/types/metro'
import type Konva from 'konva'
import { Circle } from 'react-konva'

const POINT_RADIUS = 7

interface ObjectPointHandleProps {
  point: Point
  color: string
  onMove: (point: Point) => void
  onRemove: () => void
}

const stopBubble = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
  e.cancelBubble = true
}

const setCursor = (e: Konva.KonvaEventObject<MouseEvent>, cursor: string) => {
  const stage = e.target.getStage()
  if (stage) stage.container().style.cursor = cursor
}

export const ObjectPointHandle = ({ point, color, onMove, onRemove }: ObjectPointHandleProps) => {
  const handleRemove = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    stopBubble(e)
    onRemove()
  }

  return (
    <Circle
      x={point.x}
      y={point.y}
      radius={POINT_RADIUS}
      fill="#ffffff"
      stroke={color}
      strokeWidth={2}
      draggable
      onDragMove={(e) => onMove({ x: e.target.x(), y: e.target.y() })}
      onClick={stopBubble}
      onTap={stopBubble}
      onDblClick={handleRemove}
      onDblTap={handleRemove}
      onMouseEnter={(e) => setCursor(e, 'move')}
      onMouseLeave={(e) => setCursor(e, 'default')}
    />
  )
}
