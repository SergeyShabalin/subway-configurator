import { Path } from 'react-konva'
import { bezierToPath } from '../../../MetroLines/geometry/bezier'
import { setCursor } from '../../utils/konvaEvents'
import type { ObjectSegment } from '../../utils/objectPath'
import type { ObjectPointerEvent } from '../types'

interface ObjectSegmentHitProps {
  segment: ObjectSegment
  hitWidth: number
  onInsert: (e: ObjectPointerEvent, index: number) => void
}

/** Невидимая зона клика по контуру: вставляет новую точку после начала сегмента. */
export const ObjectSegmentHit = ({ segment, hitWidth, onInsert }: ObjectSegmentHitProps) => {
  const handleInsert = (e: ObjectPointerEvent) => onInsert(e, segment.index + 1)

  return (
    <Path
      data={bezierToPath(segment.bezier)}
      stroke="transparent"
      strokeWidth={hitWidth}
      lineCap="round"
      onClick={handleInsert}
      onTap={handleInsert}
      onMouseEnter={(e) => setCursor(e, 'copy')}
      onMouseLeave={(e) => setCursor(e, 'default')}
    />
  )
}
