'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { LABEL_FONT_FAMILY } from '@/components/canvas/shared/labelFont'
import {
  formatObjectLabel,
  OBJECT_LABEL_COLOR,
  OBJECT_LABEL_FONT_SIZE,
  OBJECT_LABEL_LINE_HEIGHT,
} from '@/components/canvas/shared/objectLabelStyle'
import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { useLabelFontReady } from '@/components/canvas/shared/useLabelFontReady'
import { useTheme } from '@/context/theme-context'
import { getObjectCenter } from '@/src/lib/objects/objectCenter'
import { useMetroStore } from '@/store'
import type Konva from 'konva'
import { Text } from 'react-konva'

const LABEL_STROKE_WIDTH = 0.3

const stopBubble = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
  e.cancelBubble = true
}

/** Центрирует текст на опорной точке по его реальному размеру. */
const centerOnAnchor = (node: Konva.Text | null) => {
  if (!node) return
  node.offsetX(node.width() / 2)
  node.offsetY(node.height() / 2)
}

/**
 * Названия рек и парков на карте. Размер, цвет и интервал заданы видом объекта
 * (река синяя, парк зелёная) и не меняются в панели стилей.
 * При маршруте затемняются, по настройке скрываются (кроме режима рисования).
 */
export const MapObjectLabels = () => {
  const { theme } = useTheme()
  const objects = useMetroStore((state) => state.objects)
  const isDragEnabled = useMetroStore((state) => state.isDragEnabled)
  const isObjectsVisible = useMetroStore((state) => state.isObjectsVisible)
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const updateObject = useMetroStore((state) => state.updateObject)
  const isRouteActive = useRoute() !== null

  const isFontReady = useLabelFontReady()

  if (!isFontReady || (!isObjectsVisible && !isDrawing)) return null

  return (
    <>
      {objects.map((object) => {
        const center = getObjectCenter(object)
        if (!object.name || !center) return null

        const offset = object.labelOffset ?? { x: 0, y: 0 }
        const color = isRouteActive
          ? CANVAS_DIMMED_COLOR[theme]
          : OBJECT_LABEL_COLOR[object.kind][theme]

        const interactiveProps = isDragEnabled
          ? {
              draggable: true,
              onMouseDown: stopBubble,
              onTouchStart: stopBubble,
              onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) =>
                updateObject(object.id, {
                  labelOffset: { x: e.target.x() - center.x, y: e.target.y() - center.y },
                }),
            }
          : { listening: false }

        return (
          <Text
            key={object.id}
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
      })}
    </>
  )
}
