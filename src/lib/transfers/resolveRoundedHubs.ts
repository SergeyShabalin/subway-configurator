import type { TransferHub } from './findTransferHubs'

export interface RoundedHub extends TransferHub {
  /** Множитель кривизны: 0 — прямые переходы, ×1 — дуги окружности через станции */
  curvature: number
}

interface ResolveRoundedHubsParams {
  hubs: ReadonlyArray<TransferHub>
  /** Кривизна по ключу узла. Нет записи: узел рисуется прямыми переходами. */
  roundedHubs: Record<string, number> | undefined
}

/** Узлы, у которых включено скругление. */
export const resolveRoundedHubs = ({
  hubs,
  roundedHubs,
}: ResolveRoundedHubsParams): Array<RoundedHub> =>
  hubs.flatMap((hub) => {
    const curvature = roundedHubs?.[hub.key]
    return curvature === undefined ? [] : [{ ...hub, curvature }]
  })
