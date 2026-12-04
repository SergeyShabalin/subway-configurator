import { useMetroStore } from '@/store'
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

/** Названия станций и линии по id визуала для опций выпадающих списков. */
export const useVisualLookup = (): VisualLookup => {
  const visualToStations = useMetroStore((state) => state.visualToStations)
  const stationsById = useMetroStore((state) => state.stationsById)
  const linesById = useMetroStore((state) => state.linesById)

  return {
    nameOf: createVisualNamer(visualToStations, stationsById),
    linesOf: createVisualLiner(visualToStations, stationsById, linesById),
  }
}
