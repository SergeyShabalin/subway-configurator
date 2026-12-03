'use client'

import { Fragment } from 'react'

import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { resolveTransferWidthScale } from '@/src/lib/styles/transferStyle'
import { useMetroStore } from '@/store'
import type { VisualStation } from '@/types/metro'

import { TransferLine } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroTransfers/TransferLine/TransferLine'
import { useRoundedHubs } from './hooks/useRoundedHubs'
import { useTransferColors } from './hooks/useTransferColors'
import { useTransferInteractions } from './hooks/useTransferInteractions'
import { TransferHubShape } from './TransferHub/TransferHubShape'

interface MetroTransfersProps {
  visuals: Record<string, VisualStation>
  onTransferClick?: (transfer: string) => void
}

export const MetroTransfers = ({ visuals, onTransferClick }: MetroTransfersProps) => {
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const transferWidths = useMetroStore((state) => state.styles.transferWidths)

  const routeVisualIds = useRoute()?.visualIds

  const visualColors = useTransferColors(visuals)
  const { hubs, hiddenTransferIds } = useRoundedHubs(visuals)

  const { hoveredTransfer, handleMouseEnter, handleMouseLeave, handleClick } =
    useTransferInteractions()

  return (
    <>
      {hubs.map((hub) => (
        <TransferHubShape
          key={hub.key}
          path={hub.path}
          dimmed={routeVisualIds ? hub.visualIds.some((id) => !routeVisualIds.has(id)) : false}
        />
      ))}

      {visualTransfers.map((transfer) => {
        if (hiddenTransferIds.has(transfer.id)) return null

        const from = visuals[transfer.from_visual_id]
        const to = visuals[transfer.to_visual_id]

        if (!from || !to) return null

        const isDimmed = routeVisualIds
          ? !routeVisualIds.has(transfer.from_visual_id) ||
            !routeVisualIds.has(transfer.to_visual_id)
          : false

        return (
          <Fragment key={transfer.id}>
            <TransferLine
              id={transfer.id}
              from={from}
              to={to}
              fromColor={visualColors[transfer.from_visual_id]}
              toColor={visualColors[transfer.to_visual_id]}
              hovered={hoveredTransfer === transfer.id}
              dimmed={isDimmed}
              style={transfer.style}
              widthScale={resolveTransferWidthScale(transferWidths, transfer.id)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={(e, id) => handleClick(e, id, onTransferClick)}
            />
          </Fragment>
        )
      })}
    </>
  )
}
