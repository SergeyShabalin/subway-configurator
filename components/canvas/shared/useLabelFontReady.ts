import { useEffect, useState } from 'react'
import { LABEL_FONT_FAMILY } from './labelFont'
import { LABEL_FONT_SIZE } from './useLabelTextStyle'

/** Подписи рисуются на canvas, поэтому ждём загрузки шрифта, иначе текст измерится запасным. */
export const useLabelFontReady = (): boolean => {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    let isCancelled = false
    Promise.all([
      document.fonts.load(`400 ${LABEL_FONT_SIZE}px ${LABEL_FONT_FAMILY}`, 'Аa'),
      document.fonts.load(`700 ${LABEL_FONT_SIZE}px ${LABEL_FONT_FAMILY}`, 'Аa'),
    ])
      .catch(() => undefined)
      .finally(() => {
        if (!isCancelled) setIsReady(true)
      })
    return () => {
      isCancelled = true
    }
  }, [])

  return isReady
}
