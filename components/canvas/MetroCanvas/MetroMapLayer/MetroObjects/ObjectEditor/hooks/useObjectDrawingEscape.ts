import { useMetroStore } from '@/store'
import { useEffect } from 'react'

/** Escape выключает режим рисования. */
export const useObjectDrawingEscape = () => {
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const setDrawing = useMetroStore((state) => state.setObjectDrawing)

  useEffect(() => {
    if (!isDrawing) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawing(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawing, setDrawing])
}
