import type Konva from 'konva'
import { memo } from 'react'
import { Path } from 'react-konva'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'

import { CANVAS_HOVER_COLOR, CANVAS_TRANSFER_OUTLINE } from '@/components/canvas/shared/themeColors'

import { useTheme } from '@/context/theme-context'

import {
  FALLBACK_COLOR,
  TRANSFER_HIT_WIDTH,
  TRANSFER_LINE_WIDTH,
  TRANSFER_OUTLINE_WIDTH,
} from '../constants'
import type { TransferEdgeProps } from '../types'
import { getTransferDash } from '../utils/getTransferDash'
import { getTransferGradient } from '../utils/getTransferGradient'

type TransferLineProps = TransferEdgeProps & { style?: string }

/** Переходов на карте много, а родитель перерисовывается при наведении: memo здесь оправдан. */
export const TransferLine = memo(
  ({
    id,
    from,
    to,
    data,
    fromColor,
    toColor,
    hovered,
    dimmed,
    style,
    widthScale,
    onMouseEnter,
    onMouseLeave,
    onClick,
  }: TransferLineProps) => {
    const { theme } = useTheme()

    const dash = getTransferDash(style, widthScale)

    const outlineColor = CANVAS_TRANSFER_OUTLINE[theme]
    const hoverColor = CANVAS_HOVER_COLOR[theme]
    const dimmedColor = CANVAS_DIMMED_COLOR[theme]

    const gradientProps =
      hovered || dimmed
        ? {}
        : {
            strokeLinearGradientStartPoint: { x: from.x, y: from.y },
            strokeLinearGradientEndPoint: { x: to.x, y: to.y },
            strokeLinearGradientColorStops: getTransferGradient(
              fromColor || FALLBACK_COLOR,
              toColor || FALLBACK_COLOR
            ),
          }

    const interactionProps = dimmed
      ? { listening: false as const }
      : {
          listening: true as const,
          onMouseEnter: (e: Konva.KonvaEventObject<MouseEvent>) => onMouseEnter(e, id),
          onMouseLeave,
          onClick: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => onClick(e, id),
          onTap: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => onClick(e, id),
        }

    return (
      <>
        <Path
          data={data}
          stroke={outlineColor}
          strokeWidth={TRANSFER_OUTLINE_WIDTH * widthScale}
          dash={dash}
          opacity={0.8}
          lineCap="round"
          perfectDrawEnabled={false}
          listening={false}
        />

        <Path
          data={data}
          stroke={hovered ? hoverColor : dimmed ? dimmedColor : undefined}
          strokeWidth={TRANSFER_LINE_WIDTH * widthScale}
          dash={dash}
          opacity={0.95}
          lineCap="round"
          perfectDrawEnabled={false}
          hitStrokeWidth={Math.max(TRANSFER_HIT_WIDTH, TRANSFER_OUTLINE_WIDTH * widthScale)}
          {...gradientProps}
          {...interactionProps}
        />
      </>
    )
  }
)

TransferLine.displayName = 'TransferLine'
