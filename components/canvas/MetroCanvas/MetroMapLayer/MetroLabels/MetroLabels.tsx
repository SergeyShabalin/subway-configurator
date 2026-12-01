'use client'

import { LABEL_FONT_FAMILY } from '@/components/canvas/shared/labelFont'
import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { useLabelFontReady } from '@/components/canvas/shared/useLabelFontReady'
import { useLabelTextStyle } from '@/components/canvas/shared/useLabelTextStyle'
import { useMetroStore } from '@/store'
import type Konva from 'konva'
import { useCallback, useState } from 'react'
import { Text } from 'react-konva'

import { useMetroLabels } from './hooks/useMetroLabels'
import type { MetroLabelsProps } from './types'

export const MetroLabels = ({ stationNames, textRef, onLabelMove }: MetroLabelsProps) => {
  const visuals = useMetroStore((state) => state.visuals)
  const isDragEnabled = useMetroStore((state) => state.isDragEnabled)
  const routeVisualIds = useRoute()?.visualIds

  const isFontReady = useLabelFontReady()
  const { fontSize, labelWidth, fontStyle, fill, hoverFill, stroke, dimmedColor } =
    useLabelTextStyle()
  const { labelData } = useMetroLabels(visuals, stationNames)

  const [hoveredLabelId, setHoveredLabelId] = useState<string | null>(null)

  const handleMouseEnter = useCallback((e: Konva.KonvaEventObject<MouseEvent>, id: string) => {
    const stage = e.target.getStage()
    if (stage) stage.container().style.cursor = 'pointer'
    setHoveredLabelId(id)
  }, [])

  const handleMouseLeave = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage()
    if (stage) stage.container().style.cursor = 'default'
    setHoveredLabelId(null)
  }, [])

  const handleDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>, visualId: string) => {
      onLabelMove(visualId, e.target.x(), e.target.y())
    },
    [onLabelMove]
  )

  if (!isFontReady) return null

  return (
    <>
      {labelData.map((label) => {
        const isHovered = isDragEnabled && hoveredLabelId === label.id
        const isDimmed = routeVisualIds ? !routeVisualIds.has(label.id) : false

        const currentFill = isHovered && !isDimmed ? hoverFill : isDimmed ? dimmedColor : fill
        const currentStroke = isDimmed && !isHovered ? 'transparent' : stroke

        const interactiveProps =
          isDimmed || !isDragEnabled
            ? { listening: false }
            : {
                draggable: true,
                onMouseEnter: (e: Konva.KonvaEventObject<MouseEvent>) =>
                  handleMouseEnter(e, label.id),
                onMouseLeave: handleMouseLeave,
                onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => handleDragEnd(e, label.id),
                onMouseDown: (e: Konva.KonvaEventObject<MouseEvent>) => {
                  e.cancelBubble = true
                },
              }

        return (
          <Text
            key={`label-${label.id}`}
            ref={(node) => {
              if (node) textRef.current[label.id] = node
            }}
            x={label.x}
            y={label.y}
            offsetX={labelWidth / 2}
            text={label.text}
            fontSize={fontSize}
            fontFamily={LABEL_FONT_FAMILY}
            fontStyle={fontStyle}
            fill={currentFill}
            align="center"
            verticalAlign="middle"
            stroke={currentStroke}
            strokeWidth={0.3}
            {...interactiveProps}
          />
        )
      })}
    </>
  )
}
