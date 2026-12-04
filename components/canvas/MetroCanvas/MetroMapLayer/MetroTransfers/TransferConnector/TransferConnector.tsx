import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { CANVAS_HOVER_COLOR, CANVAS_TRANSFER_OUTLINE } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import type { Point } from '@/types/metro'
import type Konva from 'konva'
import { Path } from 'react-konva'
import {
  CONNECTOR_CORE_COLOR,
  CONNECTOR_CORE_WIDTH,
  CONNECTOR_OUTLINE_EXTRA,
  CONNECTOR_WIDTH,
  FALLBACK_COLOR,
  TRANSFER_HIT_WIDTH,
} from '../constants'
import { getTransferGradient } from '../utils/getTransferGradient'

export interface ConnectorInteraction {
  id: string
  onMouseEnter: (e: Konva.KonvaEventObject<MouseEvent>, id: string) => void
  onMouseLeave: (e: Konva.KonvaEventObject<MouseEvent>) => void
  onClick: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>, id: string) => void
}

interface TransferConnectorProps {
  /** SVG-путь связки */
  data: string
  /** Концы связки: по ним строится градиент из цвета одной линии в цвет другой */
  from: Point
  to: Point
  fromColor: string
  toColor: string
  /** Множитель толщины (×1 — по умолчанию) */
  widthScale: number
  hovered?: boolean
  dimmed?: boolean
  /** Светлая середина (у моста) */
  withCore?: boolean
  /** Без этого поля связка не реагирует на мышь и касания */
  interaction?: ConnectorInteraction
}

/** Толстая связка в цветах линий: основа моста между двумя станциями и дуг кольца узла. */
export const TransferConnector = ({
  data,
  from,
  to,
  fromColor,
  toColor,
  widthScale,
  hovered = false,
  dimmed = false,
  withCore = false,
  interaction,
}: TransferConnectorProps) => {
  const { theme } = useTheme()

  const width = CONNECTOR_WIDTH * widthScale
  const flatColor = hovered
    ? CANVAS_HOVER_COLOR[theme]
    : dimmed
      ? CANVAS_DIMMED_COLOR[theme]
      : undefined

  const gradientProps = flatColor
    ? {}
    : {
        strokeLinearGradientStartPoint: { x: from.x, y: from.y },
        strokeLinearGradientEndPoint: { x: to.x, y: to.y },
        strokeLinearGradientColorStops: getTransferGradient(
          fromColor || FALLBACK_COLOR,
          toColor || FALLBACK_COLOR
        ),
      }

  const interactionProps =
    interaction && !dimmed
      ? {
          listening: true as const,
          hitStrokeWidth: Math.max(TRANSFER_HIT_WIDTH, width),
          onMouseEnter: (e: Konva.KonvaEventObject<MouseEvent>) =>
            interaction.onMouseEnter(e, interaction.id),
          onMouseLeave: interaction.onMouseLeave,
          onClick: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) =>
            interaction.onClick(e, interaction.id),
          onTap: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) =>
            interaction.onClick(e, interaction.id),
        }
      : { listening: false as const }

  return (
    <>
      <Path
        data={data}
        stroke={CANVAS_TRANSFER_OUTLINE[theme]}
        strokeWidth={width + CONNECTOR_OUTLINE_EXTRA * widthScale}
        lineCap="butt"
        opacity={0.8}
        perfectDrawEnabled={false}
        listening={false}
      />

      <Path
        data={data}
        stroke={flatColor}
        strokeWidth={width}
        lineCap="butt"
        perfectDrawEnabled={false}
        {...gradientProps}
        {...interactionProps}
      />

      {withCore && !dimmed && (
        <Path
          data={data}
          stroke={CONNECTOR_CORE_COLOR}
          strokeWidth={CONNECTOR_CORE_WIDTH * widthScale}
          lineCap="butt"
          perfectDrawEnabled={false}
          listening={false}
        />
      )}
    </>
  )
}
