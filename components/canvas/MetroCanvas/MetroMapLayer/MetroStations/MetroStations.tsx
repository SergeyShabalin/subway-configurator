'use client'

import { TransferDropRing } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroStations/TransferDrop/TransferDropRing'
import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { findStationStyle } from '@/src/lib/styles/stationStyle'
import { useMetroStore } from '@/store'
import type Konva from 'konva'
import { useCallback, useMemo } from 'react'
import { useMetroDrag, useMetroPosition, useMetroStations } from './hooks'
import { getCapsuleRotation } from './StationCircle/helpers/getCapsuleRotation'
import { getStationKind } from './StationCircle/helpers/getStationKind'
import { StationCircle } from './StationCircle/StationCircle'
import type { MetroStationsProps, StationHandlers } from './types'

export const MetroStations = ({
  lineRef,
  textRef,
  onStationClick,
  transferDrop,
}: MetroStationsProps) => {
  const visuals = useMetroStore((state) => state.visuals)
  const lines = useMetroStore((state) => state.lines)
  const visualToStations = useMetroStore((state) => state.visualToStations)
  const stationStyles = useMetroStore((state) => state.styles.stations)
  const route = useRoute()
  const routeVisualIds = route?.visualIds

  const routeStationIds = useMemo(() => {
    if (!route) return null

    const ids = new Set<string>()
    for (const leg of route.legs) leg.stationIds.forEach((id) => ids.add(id))
    for (const access of [route.startAccess, route.endAccess]) {
      if (!access) continue
      ids.add(access.fromStationId)
      ids.add(access.toStationId)
    }
    return ids
  }, [route])

  const { appearanceByVisual } = useMetroStations(routeStationIds)
  const { savePosition } = useMetroPosition()
  const { handleDragStart, handleDragMove, handleDragEnd } = useMetroDrag()

  const { move: moveDrop, end: endDrop } = transferDrop

  const onDragMove = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>, visualId: string) => {
      // До handleDragMove: на первом событии в сторе ещё лежит стартовая позиция
      moveDrop(visualId, e.target.x(), e.target.y())
      handleDragMove(e, visualId, lineRef, textRef)
    },
    [handleDragMove, lineRef, textRef, moveDrop]
  )

  const onDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>, visualId: string) => {
      handleDragEnd(e, visualId, (id, x, y) => {
        if (endDrop(id)) return
        savePosition(id, x, y)
      })
    },
    [handleDragEnd, savePosition, endDrop]
  )

  const handlers = useMemo<StationHandlers>(
    () => ({ onDragStart: handleDragStart, onDragMove, onDragEnd, onStationClick }),
    [handleDragStart, onDragMove, onDragEnd, onStationClick]
  )

  const visualValues = Object.values(visuals).filter((v) => v && v.id)
  const dropVisual = transferDrop.target ? visuals[transferDrop.target.visualId] : null

  return (
    <>
      {visualValues.map((visual) => {
        const appearance = appearanceByVisual[visual.id]
        if (!appearance) return null

        const stationIds = visualToStations[visual.id] ?? []
        const stationId = stationIds[0]
        if (!stationId) return null

        const stationStyle = findStationStyle(
          stationStyles,
          appearance.lineIds,
          getStationKind(appearance)
        )

        // Направление линий считаем только для капсул
        const capsuleRotation =
          stationStyle?.isCapsule && appearance.isMultiLine
            ? getCapsuleRotation(visual.id, lines, visuals)
            : 0

        return (
          <StationCircle
            key={visual.id}
            visual={visual}
            appearance={appearance}
            stationId={stationId}
            isDimmed={routeVisualIds ? !routeVisualIds.has(visual.id) : false}
            stationStyle={stationStyle}
            capsuleRotation={capsuleRotation}
            handlers={handlers}
          />
        )
      })}

      {transferDrop.target && dropVisual && (
        <TransferDropRing x={dropVisual.x} y={dropVisual.y} armed={transferDrop.target.armed} />
      )}
    </>
  )
}
