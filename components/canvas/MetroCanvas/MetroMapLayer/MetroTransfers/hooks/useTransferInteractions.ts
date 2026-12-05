import type Konva from 'konva'
import { useCallback, useState } from 'react'

/**
 * Наведение и клик по переходам. Обработчики стабильны (`useCallback`), иначе `memo`
 * у `TransferLine` и `TransferBridge` не сработает и при наведении перерисуются все переходы.
 */
export const useTransferInteractions = (onTransferClick?: (transferId: string) => void) => {
  const [hoveredTransfer, setHoveredTransfer] = useState<string | null>(null)

  const handleMouseEnter = useCallback((e: Konva.KonvaEventObject<MouseEvent>, id: string) => {
    const stage = e.target.getStage()
    if (stage) {
      stage.container().style.cursor = 'pointer'
    }
    setHoveredTransfer(id)
  }, [])

  const handleMouseLeave = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage()
    if (stage) {
      stage.container().style.cursor = 'default'
    }
    setHoveredTransfer(null)
  }, [])

  const handleClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>, transferId: string) => {
      e.cancelBubble = true
      onTransferClick?.(transferId)
    },
    [onTransferClick]
  )

  return {
    hoveredTransfer,
    handleMouseEnter,
    handleMouseLeave,
    handleClick,
  }
}
