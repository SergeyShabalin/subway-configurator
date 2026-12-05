import { useMetroStore } from '@/store'
import { useMemo } from 'react'
import {
  createVisualLiner,
  createVisualNamer,
  type VisualLiner,
  type VisualNamer,
} from '../tabs/transferOptions'

interface VisualLookup {
  nameOf: VisualNamer
  linesOf: VisualLiner
}

/**
 * Названия станций и линии по id визуала. Объект стабилен между рендерами, пока не менялся
 * граф: от него зависит кэш списков опций.
 */
export const useVisualLookup = (): VisualLookup => {
  const visualToStations = useMetroStore((state) => state.visualToStations)
  const stationsById = useMetroStore((state) => state.stationsById)
  const linesById = useMetroStore((state) => state.linesById)

  return useMemo(
    () => ({
      nameOf: createVisualNamer(visualToStations, stationsById),
      linesOf: createVisualLiner(visualToStations, stationsById, linesById),
    }),
    [visualToStations, stationsById, linesById]
  )
}
