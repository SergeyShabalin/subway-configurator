import { persistRiver, removePersistedRiver } from '@/src/lib/rivers/persistRivers'
import { appendPoint, insertPoint, movePoint, removePoint } from '@/src/lib/rivers/riverOperations'
import { RIVER_WIDTH_SPEC } from '@/src/lib/rivers/riverSpec'
import type { Point, River } from '@/types/metro'
import type { SliceCreator } from '../types'

/**
 * Слайс рек: реки, озёра и заливы на карте.
 *
 * Хранить здесь: сами реки, выбранную реку и режим рисования.
 * Преобразования лежат в `riverOperations`, сохранение в `persistRivers`.
 *
 * Зависимости: нет. Данные приходят через `loaderSlice` (`setRivers`).
 */
export interface RiversSlice {
  rivers: Array<River>
  activeRiverId: string | null
  /** Режим рисования: карта перехватывает клики и ставит точки активной реки. */
  isRiverDrawing: boolean
  /** Замена всех рек (загрузка из БД). В БД не пишет. */
  setRivers: (rivers: Array<River>) => void
  selectRiver: (riverId: string | null) => void
  setRiverDrawing: (isDrawing: boolean) => void
  /** Создаёт пустую реку, выбирает её и включает рисование. */
  createRiver: () => void
  updateRiver: (riverId: string, patch: Partial<Pick<River, 'name' | 'width' | 'isClosed'>>) => void
  /** Без `index` точка добавляется в конец, иначе вставляется на это место. */
  addRiverPoint: (riverId: string, point: Point, index?: number) => void
  moveRiverPoint: (riverId: string, index: number, point: Point) => void
  removeRiverPoint: (riverId: string, index: number) => void
  deleteRiver: (riverId: string) => void
}

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const createRiversSlice: SliceCreator<RiversSlice> = (set, get) => {
  const commit = (riverId: string, transform: (river: River) => River) => {
    const { rivers } = get()
    const current = rivers.find((r) => r.id === riverId)
    if (!current) return

    const next = transform(current)
    set({ rivers: rivers.map((r) => (r.id === riverId ? next : r)) })
    persistRiver(next)
  }

  return {
    rivers: [],
    activeRiverId: null,
    isRiverDrawing: false,

    setRivers: (rivers) => set({ rivers }),
    selectRiver: (riverId) => set({ activeRiverId: riverId }),
    setRiverDrawing: (isRiverDrawing) => set({ isRiverDrawing }),

    createRiver: () => {
      const river: River = {
        id: createId(),
        name: '',
        points: [],
        width: RIVER_WIDTH_SPEC.fallback,
        isClosed: false,
      }
      set({ rivers: [...get().rivers, river], activeRiverId: river.id, isRiverDrawing: true })
      persistRiver(river)
    },

    updateRiver: (riverId, patch) => commit(riverId, (r) => ({ ...r, ...patch })),

    addRiverPoint: (riverId, point, index) =>
      commit(riverId, (r) =>
        index === undefined ? appendPoint(r, point) : insertPoint(r, index, point)
      ),

    moveRiverPoint: (riverId, index, point) => commit(riverId, (r) => movePoint(r, index, point)),

    removeRiverPoint: (riverId, index) => commit(riverId, (r) => removePoint(r, index)),

    deleteRiver: (riverId) => {
      const { rivers, activeRiverId, isRiverDrawing } = get()
      const wasActive = activeRiverId === riverId

      set({
        rivers: rivers.filter((r) => r.id !== riverId),
        activeRiverId: wasActive ? null : activeRiverId,
        isRiverDrawing: wasActive ? false : isRiverDrawing,
      })
      removePersistedRiver(riverId)
    },
  }
}
