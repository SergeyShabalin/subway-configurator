import type { Point } from '@/types/metro'
import { buildRoundedHullPath } from '../geometry/roundedHullPath'
import type { TransferHub } from './findTransferHubs'

export interface RoundedHub extends TransferHub {
  /** SVG-путь скруглённого контура */
  path: string
}

export interface ResolvedRoundedHubs {
  hubs: Array<RoundedHub>
  /** Переходы внутри скруглённых узлов: их линии не рисуются, узел заменяет их контуром */
  hiddenTransferIds: Set<string>
}

interface ResolveRoundedHubsParams {
  hubs: ReadonlyArray<TransferHub>
  visuals: Record<string, Point>
  /** Отступ контура по ключу узла. Нет записи: узел не скруглён. */
  roundedHubs: Record<string, number> | undefined
  /** Радиус маркера станции. Контур отстоит от центров станций на него плюс отступ. */
  baseRadius: number
}

export const resolveRoundedHubs = ({
  hubs,
  visuals,
  roundedHubs,
  baseRadius,
}: ResolveRoundedHubsParams): ResolvedRoundedHubs => {
  const result: Array<RoundedHub> = []
  const hiddenTransferIds = new Set<string>()

  for (const hub of hubs) {
    const padding = roundedHubs?.[hub.key]
    if (padding === undefined) continue

    const points = hub.visualIds.map((id) => visuals[id])
    const path = buildRoundedHullPath(points, baseRadius + padding)
    if (!path) continue

    result.push({ ...hub, path })
    for (const id of hub.transferIds) hiddenTransferIds.add(id)
  }

  return { hubs: result, hiddenTransferIds }
}
