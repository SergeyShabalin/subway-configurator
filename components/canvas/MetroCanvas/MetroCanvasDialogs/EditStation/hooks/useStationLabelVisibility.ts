import { useMetroStore } from '@/store'

/** Показывается ли подпись визуала. Нет визуала или поля: подпись показывается. */
export const useStationLabelVisibility = (visualId: string | undefined): boolean =>
  useMetroStore((state) => (visualId ? !state.visuals[visualId]?.isLabelHidden : true))
