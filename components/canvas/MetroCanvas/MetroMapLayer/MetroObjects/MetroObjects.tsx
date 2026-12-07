'use client'

import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { useRoute } from '@/components/canvas/shared/routing/useRoute'
import { CANVAS_PARK_COLOR, CANVAS_WATER_COLOR } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { isObjectClosed } from '@/src/lib/objects/objectSpec'
import { useMetroStore } from '@/store'
import type { MapObject, MapObjectKind } from '@/types/metro'
import { Path } from 'react-konva'
import { buildObjectPath, buildObjectSegments } from './objectPath'

const COLOR_BY_KIND = { river: CANVAS_WATER_COLOR, park: CANVAS_PARK_COLOR } as const

/** Парки под водой: река поверх парка выглядит как вода, а не как просвет. */
const DRAW_ORDER: ReadonlyArray<MapObjectKind> = ['park', 'river']

/** Незамкнутый парк (меньше трёх точек) показывается тонкой линией, иначе его не видно. */
const OPEN_SHAPE_MIN_STROKE = 2

const ObjectShape = ({ object, color }: { object: MapObject; color: string }) => {
  const closed = isObjectClosed(object)
  const segments = buildObjectSegments(object.points, closed)
  if (segments.length === 0) return null

  return (
    <Path
      data={buildObjectPath(segments, closed)}
      stroke={color}
      strokeWidth={closed ? object.width : Math.max(object.width, OPEN_SHAPE_MIN_STROKE)}
      fill={closed ? color : undefined}
      lineCap="round"
      lineJoin="round"
      perfectDrawEnabled={false}
      listening={false}
    />
  )
}

/**
 * Реки и парки: самый нижний слой карты, не интерактивный.
 * При маршруте затемняются, по настройке скрываются (кроме режима рисования).
 */
export const MetroObjects = () => {
  const { theme } = useTheme()
  const objects = useMetroStore((state) => state.objects)
  const isObjectsVisible = useMetroStore((state) => state.isObjectsVisible)
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const isRouteActive = useRoute() !== null

  if (!isObjectsVisible && !isDrawing) return null

  const resolveColor = (kind: MapObjectKind) =>
    isRouteActive ? CANVAS_DIMMED_COLOR[theme] : COLOR_BY_KIND[kind][theme]

  return (
    <>
      {DRAW_ORDER.flatMap((kind) =>
        objects
          .filter((object) => object.kind === kind)
          .map((object) => (
            <ObjectShape key={object.id} object={object} color={resolveColor(kind)} />
          ))
      )}
    </>
  )
}
