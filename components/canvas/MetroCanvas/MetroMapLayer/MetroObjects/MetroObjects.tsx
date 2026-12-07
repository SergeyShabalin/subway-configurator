'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { useTheme } from '@/context/theme-context'
import { useMetroStore } from '@/store'
import { COLOR_BY_KIND, DRAW_ORDER } from './constants'
import { useObjectsAppearance } from './hooks/useObjectsAppearance'
import { ObjectShape } from './ObjectShape/ObjectShape'
import { pickObjectColor } from './utils/pickObjectColor'

/**
 * Реки и парки: самый нижний слой карты, не интерактивный.
 * При маршруте затемняются, по настройке скрываются (кроме режима рисования).
 */
export const MetroObjects = () => {
  const { theme } = useTheme()
  const objects = useMetroStore((state) => state.objects)
  const { isVisible, isDimmed } = useObjectsAppearance()

  if (!isVisible) return null

  return (
    <>
      {DRAW_ORDER.flatMap((kind) =>
        objects
          .filter((object) => object.kind === kind)
          .map((object) => (
            <ObjectShape
              key={object.id}
              object={object}
              color={pickObjectColor(
                COLOR_BY_KIND[kind][theme],
                CANVAS_DIMMED_COLOR[theme],
                isDimmed
              )}
            />
          ))
      )}
    </>
  )
}
