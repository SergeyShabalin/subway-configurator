import { findTransferHubs } from '@/src/lib/transfers/findTransferHubs'
import {
  resolveRoundedHubs,
  type ResolvedRoundedHubs,
} from '@/src/lib/transfers/resolveRoundedHubs'
import { useMetroStore } from '@/store'
import type { VisualStation } from '@/types/metro'
import { HUB_BASE_RADIUS } from '../constants'

const NO_HUBS: ResolvedRoundedHubs = { hubs: [], hiddenTransferIds: new Set() }

/** Скруглённые узлы пересадок с готовыми контурами. Без включённых узлов ничего не считает. */
export const useRoundedHubs = (visuals: Record<string, VisualStation>): ResolvedRoundedHubs => {
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)

  if (!roundedHubs) return NO_HUBS

  return resolveRoundedHubs({
    hubs: findTransferHubs(visualTransfers, visuals),
    visuals,
    roundedHubs,
    baseRadius: HUB_BASE_RADIUS,
  })
}
