import {
  linesRepo,
  objectsRepo,
  segmentsRepo,
  stationsRepo,
  visualsRepo,
  visualStationLinksRepo,
  visualTransfersRepo,
} from '@/src/lib/indexeddb/repositories'
import { settingsRepo } from '@/src/lib/indexeddb/repositories/settings.repository'
import type { GraphData } from '@/types/metro'

export const graphService = {
  async getGraph(): Promise<GraphData> {
    const [lines, stations, visuals, links, segments, transfers, objects, stylesRecord] =
      await Promise.all([
        linesRepo.getAll(),
        stationsRepo.getAll(),
        visualsRepo.getAll(),
        visualStationLinksRepo.getAll(),
        segmentsRepo.getAll(),
        visualTransfersRepo.getAll(),
        objectsRepo.getAll(),
        settingsRepo.getStyles(),
      ])

    const visualToStations: Record<string, Array<string>> = {}
    for (const link of links) {
      if (!visualToStations[link.visual_id]) {
        visualToStations[link.visual_id] = []
      }
      visualToStations[link.visual_id].push(link.station_id)
    }

    return {
      lines: lines.map((l) => ({
        id: l.id,
        name: l.name,
        color: l.color,
        isCircular: Boolean(l.is_circular),
        type: l.type ?? 'subway',
        lineBadge: l.lineBadge,
        badgeOffsets: l.badgeOffsets,
        visualStationIds: l.visualStationIds || [],
        logicalStationIds: l.logicalStationIds || [],
      })),
      stations: stations.map((s) => ({
        id: s.id,
        name: s.name,
        lineId: s.line_id,
      })),
      visuals: visuals.map((v) => {
        const connections = links.filter((l) => l.visual_id === v.id).map((l) => l.station_id)

        return {
          id: v.id,
          x: v.x,
          y: v.y,
          labelOffset: {
            x: v.labelOffset?.x ?? 0,
            y: v.labelOffset?.y ?? -60,
          },
          connections,
          displayMode: connections.length > 1 ? 'multiple' : 'single',
          isLabelHidden: v.isLabelHidden,
        }
      }),
      segments: segments.map((s) => ({
        id: s.id,
        fromStationId: s.from_station_id,
        toStationId: s.to_station_id,
        lineId: s.line_id,
        timeMinutes: s.time_minutes,
      })),
      visualToStations,
      visualTransfers: transfers.map((t) => ({
        id: t.id,
        fromVisualId: t.from_visual_id,
        toVisualId: t.to_visual_id,
        timeMinutes: t.time_minutes,
        style: t.style,
      })),
      objects,
      // Отдаём запись целиком: новые секции стилей не требуют правок здесь,
      // лишние поля (например, id) отсекает sanitizeStyles в mapGraph.
      styles: stylesRecord,
    }
  },
}
