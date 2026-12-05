'use client'

import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { resolveTransferWidthScale } from '@/src/lib/styles/transferStyle'
import { useMetroStore } from '@/store'
import type { VisualStation } from '@/types/metro'

import { useTransferColors } from './hooks/useTransferColors'
import { useTransferInteractions } from './hooks/useTransferInteractions'
import { useTransferPaths } from './hooks/useTransferPaths'
import { TransferBridge } from './TransferBridge/TransferBridge'
import { TransferLine } from './TransferLine/TransferLine'
import type { TransferEdgeProps } from './types'
import { getTransferStyle } from './utils/getTransferStyle'

interface MetroTransfersProps {
  visuals: Record<string, VisualStation>
  onTransferClick?: (transfer: string) => void
}

export const MetroTransfers = ({ visuals, onTransferClick }: MetroTransfersProps) => {
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const transferWidths = useMetroStore((state) => state.styles.transferWidths)

  const routeVisualIds = useRoute()?.visualIds

  const visualColors = useTransferColors(visuals)
  const transferPaths = useTransferPaths(visuals)

  const { hoveredTransfer, handleMouseEnter, handleMouseLeave, handleClick } =
    useTransferInteractions(onTransferClick)

  return (
    <>
      {visualTransfers.map((transfer) => {
        const from = visuals[transfer.from_visual_id]
        const to = visuals[transfer.to_visual_id]

        if (!from || !to) return null

        const edge: TransferEdgeProps = {
          id: transfer.id,
          from,
          to,
          data: transferPaths[transfer.id],
          fromColor: visualColors[transfer.from_visual_id],
          toColor: visualColors[transfer.to_visual_id],
          hovered: hoveredTransfer === transfer.id,
          dimmed: routeVisualIds
            ? !routeVisualIds.has(transfer.from_visual_id) ||
              !routeVisualIds.has(transfer.to_visual_id)
            : false,
          widthScale: resolveTransferWidthScale(transferWidths, transfer.id),
          onMouseEnter: handleMouseEnter,
          onMouseLeave: handleMouseLeave,
          onClick: handleClick,
        }

        return getTransferStyle(transfer.style) === 'bridge' ? (
          <TransferBridge key={transfer.id} {...edge} />
        ) : (
          <TransferLine key={transfer.id} {...edge} style={transfer.style} />
        )
      })}
    </>
  )
}
