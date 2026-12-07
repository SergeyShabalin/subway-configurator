import { CANVAS_PARK_COLOR, CANVAS_WATER_COLOR } from '@/components/canvas/shared/themeColors'
import type { MapObjectKind } from '@/types/metro'

export const COLOR_BY_KIND = { river: CANVAS_WATER_COLOR, park: CANVAS_PARK_COLOR } as const

/** Парки под водой: река поверх парка выглядит как вода, а не как просвет. */
export const DRAW_ORDER: ReadonlyArray<MapObjectKind> = ['park', 'river']
