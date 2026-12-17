import { mapPresetsService, type MapPreset } from '@/src/lib/mapPresets/mapPresets'
import { useEffect, useState } from 'react'

/** Список готовых карт. Если список не загрузился, он пуст и блок выбора скрыт. */
export const useMapPresets = (): Array<MapPreset> => {
  const [presets, setPresets] = useState<Array<MapPreset>>([])

  useEffect(() => {
    let cancelled = false

    mapPresetsService
      .getList()
      .then((list) => {
        if (!cancelled) setPresets(list)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  return presets
}
