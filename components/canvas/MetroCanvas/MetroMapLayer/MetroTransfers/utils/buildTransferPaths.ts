import { findTransferHubs } from '@/src/lib/transfers/findTransferHubs'
import { resolveRoundedHubs } from '@/src/lib/transfers/resolveRoundedHubs'
import type { Point, VisualTransfer } from '@/types/metro'
import { buildHubTransferPaths } from './buildHubTransferPaths'
import { buildStraightPath } from './buildStraightPath'

/**
 * SVG-пути всех переходов по их id: прямые, а у скруглённых узлов дуги окружности.
 * Без включённых узлов поиск узлов не запускается. Переходы к отсутствующим
 * визуалам в результат не попадают.
 */
export const buildTransferPaths = (
  transfers: ReadonlyArray<VisualTransfer>,
  visuals: Record<string, Point>,
  roundedHubs: Record<string, number> | undefined
): Record<string, string> => {
  const paths: Record<string, string> = {}

  for (const transfer of transfers) {
    const from = visuals[transfer.from_visual_id]
    const to = visuals[transfer.to_visual_id]
    if (from && to) paths[transfer.id] = buildStraightPath(from, to)
  }

  if (!roundedHubs) return paths

  const transfersById = new Map(transfers.map((transfer) => [transfer.id, transfer]))
  const hubs = resolveRoundedHubs({ hubs: findTransferHubs(transfers, visuals), roundedHubs })

  for (const hub of hubs) {
    Object.assign(
      paths,
      buildHubTransferPaths({
        transfers: hub.transferIds.flatMap((id) => transfersById.get(id) ?? []),
        visualIds: hub.visualIds,
        visuals,
        curvature: hub.curvature,
      })
    )
  }

  return paths
}
