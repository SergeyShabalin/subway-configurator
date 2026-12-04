import { TransferConnector } from '../TransferConnector/TransferConnector'
import type { TransferEdgeProps } from '../types'

/** Переход «мост»: толстая связка двух станций с градиентом и светлой серединой. */
export const TransferBridge = ({
  id,
  from,
  to,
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
    data={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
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
