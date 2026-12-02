import type { CANVAS_WATER_COLOR } from '@/components/canvas/shared/themeColors'
import { THEME_VALUE } from '@/components/ui/ThemeToggle/const'
import type { MapObjectKind } from '@/types/metro'

/** Цвета по темам: ключи как у тем в themeColors, значения любые строки. */
type ThemeColors = Record<keyof typeof CANVAS_WATER_COLOR, string>

/** Размер подписей рек и парков. Не зависит от настроек подписей станций. */
export const OBJECT_LABEL_FONT_SIZE = 10

/** Множитель межстрочного интервала (1 — по умолчанию). Важен только для многострочных подписей. */
export const OBJECT_LABEL_LINE_HEIGHT: Record<MapObjectKind, number> = {
  river: 1,
  park: 1.3,
}

/** Цвет подписи по виду объекта и теме. Река синяя, парк зелёный. */
export const OBJECT_LABEL_COLOR: Record<MapObjectKind, ThemeColors> = {
  river: {
    [THEME_VALUE.LIGHT]: '#1565c0',
    [THEME_VALUE.DARK]: '#6cb6ff',
  },
  park: {
    [THEME_VALUE.LIGHT]: '#2e7d32',
    [THEME_VALUE.DARK]: '#6fcf7f',
  },
}

/** Виды объектов, у которых каждое слово названия идёт с новой строки. */
const WORD_PER_LINE_KINDS: ReadonlySet<MapObjectKind> = new Set<MapObjectKind>(['park'])

/** Текст подписи для карты: у парков слова разнесены по строкам, у остальных без изменений. */
export const formatObjectLabel = (kind: MapObjectKind, name: string): string =>
  WORD_PER_LINE_KINDS.has(kind) ? name.trim().split(/\s+/).join('\n') : name
