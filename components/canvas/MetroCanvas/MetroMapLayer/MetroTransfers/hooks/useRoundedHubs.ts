import { findTransferHubs } from '@/src/lib/transfers/findTransferHubs'
import {
  resolveRoundedHubs,
  type ResolvedRoundedHubs,
} from '@/src/lib/transfers/resolveRoundedHubs'
import { useMetroStore } from '@/store'
import type { VisualStation } from '@/types/metro'

const NO_HUBS: ResolvedRoundedHubs = { hubs: [], hiddenTransferIds: new Set() }

/** Узлы пересадок, нарисованные кольцом. Без включённых узлов ничего не считает. */
export const useRoundedHubs = (visuals: Record<string, VisualStation>): ResolvedRoundedHubs => {
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)

  if (!roundedHubs) return NO_HUBS

  return resolveRoundedHubs({ hubs: findTransferHubs(visualTransfers, visuals), roundedHubs })
}
