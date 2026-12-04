import type { VisualStation } from '@/types/metro'
import { FALLBACK_COLOR } from '../constants'
import { TransferConnector } from '../TransferConnector/TransferConnector'
import { buildRingSegments } from '../utils/buildRingSegments'

interface TransferHubRingProps {
  visualIds: ReadonlyArray<string>
  visuals: Record<string, VisualStation>
  /** Цвет линии по id визуала */
  colors: Record<string, string>
  /** Множитель кривизны: 0 — прямые хорды, ×1 — окружность через станции */
  curvature: number
  dimmed: boolean
}

/** Узел пересадок кольцом: дуги между соседними станциями с градиентом в цветах их линий. */
export const TransferHubRing = ({
  visualIds,
  visuals,
  colors,
  curvature,
  dimmed,
}: TransferHubRingProps) => {
  const nodes = visualIds.map((id) => ({
    x: visuals[id].x,
    y: visuals[id].y,
    color: colors[id] ?? FALLBACK_COLOR,
  }))

  return (
    <>
      {buildRingSegments(nodes, curvature).map((segment, index) => (
        <TransferConnector
          key={index}
          data={segment.data}
          from={segment.from}
          to={segment.to}
          fromColor={segment.from.color}
          toColor={segment.to.color}
          widthScale={1}
          dimmed={dimmed}
        />
      ))}
    </>
  )
}
