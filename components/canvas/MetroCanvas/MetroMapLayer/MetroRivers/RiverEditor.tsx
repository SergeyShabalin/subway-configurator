'use client'

import { CANVAS_HOVER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { useMetroStore } from '@/store'
import type Konva from 'konva'
import { useEffect } from 'react'
import { Path, Rect } from 'react-konva'
import { bezierToPath } from '../MetroLines/geometry/bezier'
import { buildRiverSegments } from './riverPath'
import { RiverPointHandle } from './RiverPointHandle'
import { getWorldPointer } from './worldPointer'

/** Прозрачная плоскость, перехватывающая клики по всей карте. */
const OVERLAY_EXTENT = 100000
/** Минимальная ширина зоны клика по реке для вставки точки. */
const SEGMENT_HIT_WIDTH = 16

type PointerEvent = Konva.KonvaEventObject<MouseEvent | TouchEvent>

const setCursor = (e: Konva.KonvaEventObject<MouseEvent>, cursor: string) => {
  const stage = e.target.getStage()
  if (stage) stage.container().style.cursor = cursor
}

/**
 * Режим рисования активной реки. Рендерится поверх всей карты: плоскость перехватывает клики,
 * поэтому станции и линии не выбираются. Панорама и зум продолжают работать.
 */
export const RiverEditor = () => {
  const { theme } = useTheme()
  const river = useMetroStore((state) => state.rivers.find((r) => r.id === state.activeRiverId))
  const isDrawing = useMetroStore((state) => state.isRiverDrawing)
  const addPoint = useMetroStore((state) => state.addRiverPoint)
  const movePoint = useMetroStore((state) => state.moveRiverPoint)
  const removePoint = useMetroStore((state) => state.removeRiverPoint)
  const setDrawing = useMetroStore((state) => state.setRiverDrawing)

  useEffect(() => {
    if (!isDrawing) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawing(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawing, setDrawing])

  if (!isDrawing || !river) return null

  const handleColor = CANVAS_HOVER_COLOR[theme]
  const segments = buildRiverSegments(river.points, river.isClosed)

  const handleAppend = (e: PointerEvent) => {
    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(river.id, point)
  }

  const handleInsert = (e: PointerEvent, index: number) => {
    e.cancelBubble = true
    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(river.id, point, index)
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
          strokeWidth={Math.max(river.width, SEGMENT_HIT_WIDTH)}
          lineCap="round"
          onClick={(e) => handleInsert(e, segment.index + 1)}
          onTap={(e) => handleInsert(e, segment.index + 1)}
          onMouseEnter={(e) => setCursor(e, 'copy')}
          onMouseLeave={(e) => setCursor(e, 'default')}
        />
      ))}

      {river.points.map((point, index) => (
        <RiverPointHandle
          key={index}
          point={point}
          color={handleColor}
          onMove={(next) => movePoint(river.id, index, next)}
          onRemove={() => removePoint(river.id, index)}
        />
      ))}
    </>
  )
}
