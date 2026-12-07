'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { OBJECT_LABEL_COLOR } from '@/components/canvas/shared/objectLabelStyle'
import { useLabelFontReady } from '@/components/canvas/shared/useLabelFontReady'
import { useTheme } from '@/context/theme-context'
import { useMetroStore } from '@/store'
import { useObjectsAppearance } from '../hooks/useObjectsAppearance'
import { pickObjectColor } from '../utils/pickObjectColor'
import { MapObjectLabel } from './MapObjectLabel/MapObjectLabel'

/**
 * Названия рек и парков на карте. Размер, цвет и интервал заданы видом объекта
 * (река синяя, парк зелёная) и не меняются в панели стилей.
 * При маршруте затемняются, по настройке скрываются (кроме режима рисования).
 */
export const MapObjectLabels = () => {
  const { theme } = useTheme()
  const objects = useMetroStore((state) => state.objects)
  const { isVisible, isDimmed } = useObjectsAppearance()
  const isFontReady = useLabelFontReady()

  if (!isFontReady || !isVisible) return null

  return (
    <>
      {objects.map((object) => (
        <MapObjectLabel
          key={object.id}
          object={object}
          color={pickObjectColor(
            OBJECT_LABEL_COLOR[object.kind][theme],
            CANVAS_DIMMED_COLOR[theme],
            isDimmed
          )}
        />
      ))}
    </>
  )
}
