import { findTransferHubs, type TransferHub } from '@/src/lib/transfers/findTransferHubs'
import { useMetroStore } from '@/store'
import { useMemo } from 'react'

/** Узлы из трёх и более станций. Пересчитываются только при смене переходов или раскладки. */
export const useTransferHubs = (): Array<TransferHub> => {
  const visuals = useMetroStore((state) => state.visuals)
  const visualTransfers = useMetroStore((state) => state.visualTransfers)

  return useMemo(() => findTransferHubs(visualTransfers, visuals), [visualTransfers, visuals])
}
