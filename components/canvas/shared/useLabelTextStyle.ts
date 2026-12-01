import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import {
  CANVAS_LABEL_FILL,
  CANVAS_LABEL_FONT_STYLE,
  CANVAS_LABEL_HOVER_FILL,
  CANVAS_LABEL_STROKE,
} from '@/components/canvas/shared/themeColors'
import { THEME_VALUE } from '@/components/ui/ThemeToggle/const'
import { useTheme } from '@/context/theme-context'
import { useMetroStore } from '@/store'

export const LABEL_FONT_SIZE = 14
const LABEL_WIDTH = 60

/** Вид подписей на карте: общий для подписей станций и объектов, настраивается во вкладке стилей. */
export const useLabelTextStyle = () => {
  const { theme } = useTheme()
  const custom = useMetroStore((state) => state.styles.labels)

  const fontSize = custom?.fontSize ?? LABEL_FONT_SIZE
  const isBold = custom?.bold ?? CANVAS_LABEL_FONT_STYLE[theme] === 'bold'
  const fontStyle =
    [custom?.italic && 'italic', isBold && 'bold'].filter(Boolean).join(' ') || 'normal'
  const customColor = theme === THEME_VALUE.DARK ? custom?.colorDark : custom?.colorLight

  return {
    fontSize,
    labelWidth: (LABEL_WIDTH * fontSize) / LABEL_FONT_SIZE,
    fontStyle,
    fill: customColor ?? CANVAS_LABEL_FILL[theme],
    hoverFill: CANVAS_LABEL_HOVER_FILL[theme],
    stroke: CANVAS_LABEL_STROKE[theme],
    dimmedColor: CANVAS_DIMMED_COLOR[theme],
  }
}
