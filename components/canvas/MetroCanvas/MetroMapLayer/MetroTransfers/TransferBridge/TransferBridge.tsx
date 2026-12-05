import { memo } from 'react'
import { TransferConnector } from '../TransferConnector/TransferConnector'
import type { TransferEdgeProps } from '../types'

/** Переход «мост»: толстая связка двух станций с градиентом и светлой серединой. */
export const TransferBridge = memo(
  ({
    id,
    from,
    to,
    data,
    fromColor,
    toColor,
    hovered,
    dimmed,
    widthScale,
    onMouseEnter,
    onMouseLeave,
    onClick,
  }: TransferEdgeProps) => (
    <TransferConnector
      data={data}
      from={from}
      to={to}
      fromColor={fromColor}
      toColor={toColor}
      widthScale={widthScale}
      hovered={hovered}
      dimmed={dimmed}
      withCore
      interaction={{ id, onMouseEnter, onMouseLeave, onClick }}
    />
  )
)

TransferBridge.displayName = 'TransferBridge'
