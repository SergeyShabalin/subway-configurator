import type { VisualTransfer } from '@/types/metro'

/** Узел: станции, связанные переходами в одну группу (прямо или через другие станции). */
export interface TransferHub {
  /** Отсортированные id визуалов через «|». Меняется при добавлении или удалении станции узла. */
  key: string
  visualIds: Array<string>
  transferIds: Array<string>
}

/** Минимум станций в узле, который можно скруглить. */
export const MIN_HUB_SIZE = 3

const KEY_SEPARATOR = '|'

/**
 * Находит узлы из `MIN_HUB_SIZE` и более станций. Переходы к визуалам,
 * которых нет в `visuals`, не учитываются.
 */
export const findTransferHubs = (
  transfers: ReadonlyArray<VisualTransfer>,
  visuals: Record<string, unknown>
): Array<TransferHub> => {
  const links = transfers.filter((t) => visuals[t.from_visual_id] && visuals[t.to_visual_id])

  const parent = new Map<string, string>()
  const find = (id: string): string => {
    const parentId = parent.get(id)
    if (parentId === undefined || parentId === id) return id

    const root = find(parentId)
    parent.set(id, root)
    return root
  }

  for (const link of links) {
    const fromRoot = find(link.from_visual_id)
    const toRoot = find(link.to_visual_id)
    if (fromRoot !== toRoot) parent.set(fromRoot, toRoot)
  }

  const groups = new Map<string, { visualIds: Set<string>; transferIds: Array<string> }>()
  for (const link of links) {
    const root = find(link.from_visual_id)
    const group = groups.get(root) ?? { visualIds: new Set<string>(), transferIds: [] }

    group.visualIds.add(link.from_visual_id)
    group.visualIds.add(link.to_visual_id)
    group.transferIds.push(link.id)
    groups.set(root, group)
  }

  return [...groups.values()]
    .filter((group) => group.visualIds.size >= MIN_HUB_SIZE)
    .map((group) => {
      const visualIds = [...group.visualIds].sort()
      return { key: visualIds.join(KEY_SEPARATOR), visualIds, transferIds: group.transferIds }
    })
}
