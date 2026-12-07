import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { useMetroStore } from '@/store'

export interface ObjectsAppearance {
  /** Показывать ли объекты и подписи: по настройке или пока идёт рисование. */
  isVisible: boolean
  /** Затемнять ли объекты: на карте показан маршрут. */
  isDimmed: boolean
}

/** Общее для фигур и подписей правило: когда объекты видны и когда затемнены. */
export const useObjectsAppearance = (): ObjectsAppearance => {
  const isObjectsVisible = useMetroStore((state) => state.isObjectsVisible)
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const isRouteActive = useRoute() !== null

  return { isVisible: isObjectsVisible || isDrawing, isDimmed: isRouteActive }
}
