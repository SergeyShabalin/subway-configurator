import {
  appendPoint,
  insertPoint,
  movePoint,
  removePoint,
} from '@/src/lib/objects/objectOperations'
import { OBJECT_WIDTH_SPEC } from '@/src/lib/objects/objectSpec'
import { persistObject, removePersistedObject } from '@/src/lib/objects/persistObjects'
import type { MapObject, MapObjectKind, Point } from '@/types/metro'
import type { SliceCreator } from '../types'

/**
 * Слайс объектов карты: реки, озёра, заливы и парки.
 *
 * Хранить здесь: сами объекты, выбранный объект и режим рисования.
 * Преобразования лежат в `objectOperations`, сохранение в `persistObjects`.
 *
 * Зависимости: нет. Данные приходят через `loaderSlice` (`setObjects`).
 */
export interface ObjectsSlice {
  objects: Array<MapObject>
  activeObjectId: string | null
  /** Режим рисования: карта перехватывает клики и ставит точки активного объекта. */
  isObjectDrawing: boolean
  /** Замена всех объектов (загрузка из БД). В БД не пишет. */
  setObjects: (objects: Array<MapObject>) => void
  selectObject: (objectId: string | null) => void
  setObjectDrawing: (isDrawing: boolean) => void
  /** Создаёт пустой объект вида `kind`, выбирает его и включает рисование. */
  createObject: (kind: MapObjectKind) => void
  updateObject: (
    objectId: string,
    patch: Partial<Pick<MapObject, 'name' | 'width' | 'isClosed' | 'labelOffset'>>
  ) => void
  /** Без `index` точка добавляется в конец, иначе вставляется на это место. */
  addObjectPoint: (objectId: string, point: Point, index?: number) => void
  moveObjectPoint: (objectId: string, index: number, point: Point) => void
  removeObjectPoint: (objectId: string, index: number) => void
  deleteObject: (objectId: string) => void
}

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const createObjectsSlice: SliceCreator<ObjectsSlice> = (set, get) => {
  const commit = (objectId: string, transform: (object: MapObject) => MapObject) => {
    const { objects } = get()
    const current = objects.find((o) => o.id === objectId)
    if (!current) return

    const next = transform(current)
    set({ objects: objects.map((o) => (o.id === objectId ? next : o)) })
    persistObject(next)
  }

  return {
    objects: [],
    activeObjectId: null,
    isObjectDrawing: false,

    setObjects: (objects) => set({ objects }),
    selectObject: (objectId) => set({ activeObjectId: objectId }),
    setObjectDrawing: (isObjectDrawing) => set({ isObjectDrawing }),

    createObject: (kind) => {
      const object: MapObject = {
        id: createId(),
        kind,
        name: '',
        points: [],
        width: OBJECT_WIDTH_SPEC[kind].fallback,
        isClosed: kind === 'park',
      }
      set({ objects: [...get().objects, object], activeObjectId: object.id, isObjectDrawing: true })
      persistObject(object)
    },

    updateObject: (objectId, patch) => commit(objectId, (o) => ({ ...o, ...patch })),

    addObjectPoint: (objectId, point, index) =>
      commit(objectId, (o) =>
        index === undefined ? appendPoint(o, point) : insertPoint(o, index, point)
      ),

    moveObjectPoint: (objectId, index, point) =>
      commit(objectId, (o) => movePoint(o, index, point)),

    removeObjectPoint: (objectId, index) => commit(objectId, (o) => removePoint(o, index)),

    deleteObject: (objectId) => {
      const { objects, activeObjectId, isObjectDrawing } = get()
      const wasActive = activeObjectId === objectId

      set({
        objects: objects.filter((o) => o.id !== objectId),
        activeObjectId: wasActive ? null : activeObjectId,
        isObjectDrawing: wasActive ? false : isObjectDrawing,
      })
      removePersistedObject(objectId)
    },
  }
}
