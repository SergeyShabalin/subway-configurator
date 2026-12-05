import type { VisualStation } from '@/types/metro'
import type Konva from 'konva'

/** Общие свойства перехода-ребра между двумя станциями. */
export interface TransferEdgeProps {
  id: string
  from: VisualStation
  to: VisualStation
  /** SVG-путь перехода: прямая или дуга окружности (скруглённый узел) */
  data: string
  fromColor: string
  toColor: string
  hovered: boolean
  dimmed: boolean
  /** Множитель толщины (×1 — по умолчанию) */
  widthScale: number
  onMouseEnter: (e: Konva.KonvaEventObject<MouseEvent>, id: string) => void
  onMouseLeave: (e: Konva.KonvaEventObject<MouseEvent>) => void
  onClick: (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>, id: string) => void
}
