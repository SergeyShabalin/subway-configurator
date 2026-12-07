import { useMetroStore } from '@/store'
import type { Point } from '@/types/metro'
import { getWorldPointer } from '../../utils/worldPointer'
import type { ObjectPointerEvent } from '../types'

/** Активный объект и действия над его точками: добавить, вставить, переместить, удалить. */
export const useObjectEditing = () => {
  const object = useMetroStore((state) => state.objects.find((o) => o.id === state.activeObjectId))
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const addPoint = useMetroStore((state) => state.addObjectPoint)
  const movePoint = useMetroStore((state) => state.moveObjectPoint)
  const removePoint = useMetroStore((state) => state.removeObjectPoint)

  const appendPoint = (e: ObjectPointerEvent) => {
    if (!object) return

    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(object.id, point)
  }

  const insertPoint = (e: ObjectPointerEvent, index: number) => {
    e.cancelBubble = true
    if (!object) return

    const point = getWorldPointer(e.target.getStage())
    if (point) addPoint(object.id, point, index)
  }

  return {
    object,
    isDrawing,
    appendPoint,
    insertPoint,
    movePoint: (index: number, point: Point) => {
      if (object) movePoint(object.id, index, point)
    },
    removePoint: (index: number) => {
      if (object) removePoint(object.id, index)
    },
  }
}
