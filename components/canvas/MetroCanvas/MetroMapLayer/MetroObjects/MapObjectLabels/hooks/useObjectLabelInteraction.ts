import { getObjectCenter } from '@/src/lib/objects/objectCenter'
import { useMetroStore } from '@/store'
import type { MapObject } from '@/types/metro'
import type Konva from 'konva'
import { stopBubble } from '../../utils/konvaEvents'

type ObjectCenter = ReturnType<typeof getObjectCenter>

const NON_INTERACTIVE = { listening: false } as const

/** Свойства Konva для подписи: перетаскиваемая при включённой настройке, иначе не слушает события. */
export const useObjectLabelInteraction = (object: MapObject, center: ObjectCenter) => {
  const isDragEnabled = useMetroStore((state) => state.isDragEnabled)
  const updateObject = useMetroStore((state) => state.updateObject)

  if (!isDragEnabled || !center) return NON_INTERACTIVE

  return {
    draggable: true,
    onMouseDown: stopBubble,
    onTouchStart: stopBubble,
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) =>
      updateObject(object.id, {
        labelOffset: { x: e.target.x() - center.x, y: e.target.y() - center.y },
      }),
  }
}
