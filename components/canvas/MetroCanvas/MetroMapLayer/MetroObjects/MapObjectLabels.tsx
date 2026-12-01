'use client'

import { LABEL_FONT_FAMILY } from '@/components/canvas/shared/labelFont'
import { useLabelFontReady } from '@/components/canvas/shared/useLabelFontReady'
import { useLabelTextStyle } from '@/components/canvas/shared/useLabelTextStyle'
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

/** Названия рек и парков на карте. Вид текста общий с подписями станций (вкладка стилей). */
export const MapObjectLabels = () => {
  const objects = useMetroStore((state) => state.objects)
  const isDragEnabled = useMetroStore((state) => state.isDragEnabled)
  const updateObject = useMetroStore((state) => state.updateObject)

  const isFontReady = useLabelFontReady()
  const { fontSize, fontStyle, fill, stroke } = useLabelTextStyle()

  if (!isFontReady) return null

  return (
    <>
      {objects.map((object) => {
        const center = getObjectCenter(object)
        if (!object.name || !center) return null

        const offset = object.labelOffset ?? { x: 0, y: 0 }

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
            text={object.name}
            fontSize={fontSize}
            fontFamily={LABEL_FONT_FAMILY}
            fontStyle={fontStyle}
            fill={fill}
            stroke={stroke}
            strokeWidth={LABEL_STROKE_WIDTH}
            align="center"
            {...interactiveProps}
          />
        )
      })}
    </>
  )
}
