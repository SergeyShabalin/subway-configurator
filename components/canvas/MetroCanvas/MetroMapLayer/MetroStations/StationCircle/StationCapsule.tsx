'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { CANVAS_CAPSULE_OUTLINE, CANVAS_STATION_FILL } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import type { ResolvedStationStyle } from '@/src/lib/styles/stationStyle'
import type Konva from 'konva'
import { Shape } from 'react-konva'
import type { StationAppearance } from '../types'
import {
  CAPSULE_DOT_GAP,
  CAPSULE_DOT_RADIUS,
  CAPSULE_PADDING,
  CAPSULE_STROKE_WIDTH,
  MIN_TOUCH_RADIUS_PX,
} from './constants'
import { useIsCoarsePointer } from './hooks/useIsCoarsePointer'

interface StationCapsuleProps {
  x: number
  y: number
  /** Поворот в градусах */
  rotation: number
  appearance: StationAppearance
  isDimmed: boolean
  style: ResolvedStationStyle
  shadowProps: object
  interactiveProps: object
}

/** Контур капсулы вокруг ряда точек: горизонтально, центр в (0, 0) */
const traceCapsule = (context: Konva.Context, halfSpan: number, radius: number) => {
  context.beginPath()
  context.moveTo(-halfSpan, -radius)
  context.lineTo(halfSpan, -radius)
  context.arc(halfSpan, 0, radius, -Math.PI / 2, Math.PI / 2, false)
  context.lineTo(-halfSpan, radius)
  context.arc(-halfSpan, 0, radius, Math.PI / 2, (Math.PI * 3) / 2, false)
  context.closePath()
}

export const StationCapsule = ({
  x,
  y,
  rotation,
  appearance,
  isDimmed,
  style,
  shadowProps,
  interactiveProps,
}: StationCapsuleProps) => {
  const { theme } = useTheme()
  const isCoarse = useIsCoarsePointer()

  const dimmedColor = CANVAS_DIMMED_COLOR[theme]
  const colors = appearance.colors ?? []
  const dotColors = colors.map((color, i) =>
    isDimmed || appearance.colorsActive?.[i] === false ? dimmedColor : color
  )

  const scale = style.sizeScale
  const gap = CAPSULE_DOT_GAP * scale
  const dotRadius = CAPSULE_DOT_RADIUS * scale
  const radius = (CAPSULE_DOT_RADIUS + CAPSULE_PADDING) * scale
  const halfSpan = ((dotColors.length - 1) * gap) / 2

  const sceneFunc = (context: Konva.Context, shape: Konva.Shape) => {
    traceCapsule(context, halfSpan, radius)
    context.fillStrokeShape(shape)

    dotColors.forEach((color, i) => {
      context.beginPath()
      context.arc(-halfSpan + i * gap, 0, dotRadius, 0, Math.PI * 2, false)
      context.closePath()
      context.setAttr('fillStyle', color)
      context.fill()
    })
  }

  // На сенсорных экранах зона касания расширяется до минимума в экранных пикселях
  const hitFunc = (context: Konva.Context, shape: Konva.Shape) => {
    const absScale = shape.getAbsoluteScale().x || 1
    const extra = isCoarse ? Math.max(0, MIN_TOUCH_RADIUS_PX / absScale - radius) : 0
    traceCapsule(context, halfSpan + extra, radius + extra)
    context.fillStrokeShape(shape)
  }

  return (
    <Shape
      x={x}
      y={y}
      rotation={rotation}
      sceneFunc={sceneFunc}
      hitFunc={hitFunc}
      fill={CANVAS_STATION_FILL[theme]}
      stroke={isDimmed ? dimmedColor : CANVAS_CAPSULE_OUTLINE[theme]}
      strokeWidth={CAPSULE_STROKE_WIDTH * style.strokeScale}
      {...shadowProps}
      {...interactiveProps}
    />
  )
}
