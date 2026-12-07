import { Rect } from 'react-konva'
import { setCursor } from '../../utils/konvaEvents'
import { OVERLAY_EXTENT } from '../constants'
import type { ObjectPointerEvent } from '../types'

interface ObjectOverlayProps {
  onAppend: (e: ObjectPointerEvent) => void
}

/** Прозрачная плоскость поверх всей карты: перехватывает клики, поэтому станции и линии не выбираются. */
export const ObjectOverlay = ({ onAppend }: ObjectOverlayProps) => (
  <Rect
    x={-OVERLAY_EXTENT}
    y={-OVERLAY_EXTENT}
    width={OVERLAY_EXTENT * 2}
    height={OVERLAY_EXTENT * 2}
    fill="transparent"
    onClick={onAppend}
    onTap={onAppend}
    onMouseEnter={(e) => setCursor(e, 'crosshair')}
    onMouseLeave={(e) => setCursor(e, 'default')}
  />
)
