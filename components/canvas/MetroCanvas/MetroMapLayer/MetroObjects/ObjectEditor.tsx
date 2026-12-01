'use client'

import { CANVAS_HOVER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { isObjectClosed } from '@/src/lib/objects/objectSpec'
import { useMetroStore } from '@/store'
import type Konva from 'konva'
import { useEffect } from 'react'
import { Path, Rect } from 'react-konva'
import { bezierToPath } from '../MetroLines/geometry/bezier'
import { buildObjectSegments } from './objectPath'
import { ObjectPointHandle } from './ObjectPointHandle'
import { getWorldPointer } from './worldPointer'

/** Прозрачная плоскость, перехватывающая клики по всей карте. */
const OVERLAY_EXTENT = 100000
/** Минимальная ширина зоны клика по контуру для вставки точки. */
const SEGMENT_HIT_WIDTH = 16

type PointerEvent = Konva.KonvaEventObject<MouseEvent | TouchEvent>

const setCursor = (e: Konva.KonvaEventObject<MouseEvent>, cursor: string) => {
  const stage = e.target.getStage()
  if (stage) stage.container().style.cursor = cursor
}

/**
 * Режим рисования активного объекта. Рендерится поверх всей карты: плоскость перехватывает клики,
 * поэтому станции и линии не выбираются. Панорама и зум продолжают работать.
 */
export const ObjectEditor = () => {
  const { theme } = useTheme()
  const object = useMetroStore((state) => state.objects.find((o) => o.id === state.activeObjectId))
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const addPoint = useMetroStore((state) => state.addObjectPoint)
  const movePoint = useMetroStore((state) => state.moveObjectPoint)
  const removePoint = useMetroStore((state) => state.removeObjectPoint)
  const setDrawing = useMetroStore((state) => state.setObjectDrawing)

  useEffect(() => {
    if (!isDrawing) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawing(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawing, setDrawing])

  if (!isDrawing || !object) return null

  const handleColor = CANVAS_HOVER_COLOR[theme]
  const segments = buildObjectSegments(object.points, isObjectClosed(object))
  const hitWidth = Math.max(object.width, SEGMENT_HIT_WIDTH)

  const handleAppend = (e: PointerEvent) => {
    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(object.id, point)
  }

  const handleInsert = (e: PointerEvent, index: number) => {
    e.cancelBubble = true
    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(object.id, point, index)
  }

  return (
    <>
      <Rect
        x={-OVERLAY_EXTENT}
        y={-OVERLAY_EXTENT}
        width={OVERLAY_EXTENT * 2}
        height={OVERLAY_EXTENT * 2}
        fill="transparent"
        onClick={handleAppend}
        onTap={handleAppend}
        onMouseEnter={(e) => setCursor(e, 'crosshair')}
        onMouseLeave={(e) => setCursor(e, 'default')}
      />

      {segments.map((segment) => (
        <Path
          key={segment.index}
          data={bezierToPath(segment.bezier)}
          stroke="transparent"
          strokeWidth={hitWidth}
          lineCap="round"
          onClick={(e) => handleInsert(e, segment.index + 1)}
          onTap={(e) => handleInsert(e, segment.index + 1)}
          onMouseEnter={(e) => setCursor(e, 'copy')}
          onMouseLeave={(e) => setCursor(e, 'default')}
        />
      ))}

      {object.points.map((point, index) => (
        <ObjectPointHandle
          key={index}
          point={point}
          color={handleColor}
          onMove={(next) => movePoint(object.id, index, next)}
          onRemove={() => removePoint(object.id, index)}
        />
      ))}
    </>
  )
}
