'use client'

import { CANVAS_HOVER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { isObjectClosed } from '@/src/lib/objects/objectSpec'
import { buildObjectSegments } from '../utils/objectPath'
import { SEGMENT_HIT_WIDTH } from './constants'
import { useObjectDrawingEscape } from './hooks/useObjectDrawingEscape'
import { useObjectEditing } from './hooks/useObjectEditing'
import { ObjectOverlay } from './ObjectOverlay/ObjectOverlay'
import { ObjectPointHandle } from './ObjectPointHandle/ObjectPointHandle'
import { ObjectSegmentHit } from './ObjectSegmentHit/ObjectSegmentHit'

/**
 * Режим рисования активного объекта. Рендерится поверх всей карты: плоскость перехватывает клики,
 * поэтому станции и линии не выбираются. Панорама и зум продолжают работать.
 */
export const ObjectEditor = () => {
  const { theme } = useTheme()
  const { object, isDrawing, appendPoint, insertPoint, movePoint, removePoint } = useObjectEditing()
  useObjectDrawingEscape()

  if (!isDrawing || !object) return null

  const handleColor = CANVAS_HOVER_COLOR[theme]
  const segments = buildObjectSegments(object.points, isObjectClosed(object))
  const hitWidth = Math.max(object.width, SEGMENT_HIT_WIDTH)

  return (
    <>
      <ObjectOverlay onAppend={appendPoint} />

      {segments.map((segment) => (
        <ObjectSegmentHit
          key={segment.index}
          segment={segment}
          hitWidth={hitWidth}
          onInsert={insertPoint}
        />
      ))}

      {object.points.map((point, index) => (
        <ObjectPointHandle
          key={index}
          index={index}
          point={point}
          color={handleColor}
          onMove={movePoint}
          onRemove={removePoint}
        />
      ))}
    </>
  )
}
