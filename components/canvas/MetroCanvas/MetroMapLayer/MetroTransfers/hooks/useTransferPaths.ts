import { useMetroStore } from '@/store'
import type { VisualStation } from '@/types/metro'
import { useMemo } from 'react'
import { buildTransferPaths } from '../utils/buildTransferPaths'

/**
 * Пути переходов по id. Сборка путей и поиск узлов дороже отрисовки одного перехода,
 * а компонент перерисовывается при каждом наведении, поэтому результат кэшируется
 * и пересчитывается только при смене переходов, раскладки или настроек узлов.
 */
export const useTransferPaths = (
  visuals: Record<string, VisualStation>
): Record<string, string> => {
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)

  return useMemo(
    () => buildTransferPaths(visualTransfers, visuals, roundedHubs),
    [visualTransfers, visuals, roundedHubs]
  )
}
