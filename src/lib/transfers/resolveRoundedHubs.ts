import type { TransferHub } from './findTransferHubs'

export interface RoundedHub extends TransferHub {
  /** Множитель кривизны кольца: 0 — прямые хорды, ×1 — окружность через станции */
  curvature: number
}

export interface ResolvedRoundedHubs {
  hubs: Array<RoundedHub>
  /** Переходы внутри узлов с кольцом: их линии не рисуются, узел заменяет их кольцом */
  hiddenTransferIds: Set<string>
}

interface ResolveRoundedHubsParams {
  hubs: ReadonlyArray<TransferHub>
  /** Кривизна кольца по ключу узла. Нет записи: узел рисуется переходами. */
  roundedHubs: Record<string, number> | undefined
}

export const resolveRoundedHubs = ({
  hubs,
  roundedHubs,
}: ResolveRoundedHubsParams): ResolvedRoundedHubs => {
  const result: Array<RoundedHub> = []
  const hiddenTransferIds = new Set<string>()

  for (const hub of hubs) {
    const curvature = roundedHubs?.[hub.key]
    if (curvature === undefined) continue

    result.push({ ...hub, curvature })
    for (const id of hub.transferIds) hiddenTransferIds.add(id)
  }

  return { hubs: result, hiddenTransferIds }
}
