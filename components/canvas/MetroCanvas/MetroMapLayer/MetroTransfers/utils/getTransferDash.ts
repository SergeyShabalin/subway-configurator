import { DASH_PATTERN } from '../constants'
import { getTransferStyle } from './getTransferStyle'

/** Шаблон пунктира, растянутый вместе с толщиной, чтобы вид не «ломался» на толстых линиях. */
export const getTransferDash = (
  style: string | undefined,
  widthScale: number
): Array<number> | undefined =>
  DASH_PATTERN[getTransferStyle(style)]?.map((length) => length * widthScale)
