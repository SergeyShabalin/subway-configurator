import type { SliceCreator } from '../types'

const DRAG_STORAGE_KEY = 'metro-drag-enabled'
const OBJECTS_VISIBLE_STORAGE_KEY = 'metro-objects-visible'

const readStoredBoolean = (key: string, fallback: boolean): boolean => {
  if (typeof window === 'undefined') return fallback

  const storedValue = localStorage.getItem(key)

  return storedValue === null ? fallback : storedValue === 'true'
}

const writeStoredBoolean = (key: string, value: boolean) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, String(value))
  }
}

/**
 * Слайс пользовательских настроек интерфейса.
 *
 * Хранит настройки поведения и отображения интерфейса.
 */
export interface SettingsSlice {
  /** Можно ли перетаскивать станции, подписи и бейджи линий. */
  isDragEnabled: boolean
  setDragEnabled: (isDragEnabled: boolean) => void
  /** Показывать ли реки и парки вместе с их подписями. */
  isObjectsVisible: boolean
  setObjectsVisible: (isObjectsVisible: boolean) => void
}

export const createSettingsSlice: SliceCreator<SettingsSlice> = (set) => ({
  isDragEnabled: readStoredBoolean(DRAG_STORAGE_KEY, false),

  setDragEnabled: (isDragEnabled) => {
    writeStoredBoolean(DRAG_STORAGE_KEY, isDragEnabled)
    set({ isDragEnabled })
  },

  isObjectsVisible: readStoredBoolean(OBJECTS_VISIBLE_STORAGE_KEY, true),

  setObjectsVisible: (isObjectsVisible) => {
    writeStoredBoolean(OBJECTS_VISIBLE_STORAGE_KEY, isObjectsVisible)
    set({ isObjectsVisible })
  },
})
