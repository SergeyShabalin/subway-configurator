import type { SliceCreator } from '../types'

const STORAGE_KEY = 'metro-drag-enabled'

const getInitialDragEnabled = (): boolean => {
  if (typeof window === 'undefined') return false

  const storedValue = localStorage.getItem(STORAGE_KEY)

  return storedValue === null ? false : storedValue === 'true'
}

/**
 * Слайс пользовательских настроек интерфейса.
 *
 * Хранит настройки поведения интерфейса.
 */
export interface SettingsSlice {
  /** Можно ли перетаскивать станции, подписи и бейджи линий. */
  isDragEnabled: boolean
  setDragEnabled: (isDragEnabled: boolean) => void
}

export const createSettingsSlice: SliceCreator<SettingsSlice> = (set) => ({
  isDragEnabled: getInitialDragEnabled(),

  setDragEnabled: (isDragEnabled) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, String(isDragEnabled))
    }

    set({ isDragEnabled })
  },
})
