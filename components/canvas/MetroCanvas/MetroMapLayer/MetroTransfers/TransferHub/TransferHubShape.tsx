import { CANVAS_DIMMED_COLOR } from '@/components/canvas/shared/dimmedColors'
import { CANVAS_LABEL_FILL, CANVAS_STATION_FILL } from '@/components/canvas/shared/themeColors'
import { useTheme } from '@/context/theme-context'
import { Path } from 'react-konva'
import { HUB_STROKE_WIDTH } from '../constants'

interface TransferHubShapeProps {
  path: string
  dimmed: boolean
}

/** Скруглённый контур узла пересадок. Лежит под станциями, сам не интерактивен. */
export const TransferHubShape = ({ path, dimmed }: TransferHubShapeProps) => {
  const { theme } = useTheme()

  return (
    <Path
      data={path}
      fill={CANVAS_STATION_FILL[theme]}
      stroke={dimmed ? CANVAS_DIMMED_COLOR[theme] : CANVAS_LABEL_FILL[theme]}
      strokeWidth={HUB_STROKE_WIDTH}
      lineJoin="round"
      perfectDrawEnabled={false}
      listening={false}
    />
  )
}
