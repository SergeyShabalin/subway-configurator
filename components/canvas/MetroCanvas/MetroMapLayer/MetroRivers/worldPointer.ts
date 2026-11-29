import type { Point } from '@/types/metro'
import type Konva from 'konva'

/** Позиция курсора или касания в координатах сцены (с учётом масштаба и сдвига камеры). */
export const getWorldPointer = (stage: Konva.Stage | null): Point | null => {
  const pointer = stage?.getPointerPosition()
  if (!stage || !pointer) return null

  return stage.getAbsoluteTransform().copy().invert().point(pointer)
}
