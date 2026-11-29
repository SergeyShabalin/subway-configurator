import { riversService } from '@/src/lib/services'
import type { River } from '@/types/metro'

const PERSIST_DELAY_MS = 300
const timers = new Map<string, ReturnType<typeof setTimeout>>()

const logError = (message: string) => (error: unknown) => console.error(message, error)

/** Запись реки с debounce на реку: перетаскивание точки не пишет в базу на каждый шаг. */
export const persistRiver = (river: River) => {
  clearTimeout(timers.get(river.id))
  timers.set(
    river.id,
    setTimeout(() => {
      timers.delete(river.id)
      riversService.save(river).catch(logError('Save river failed:'))
    }, PERSIST_DELAY_MS)
  )
}

/** Удаляет реку из базы и отменяет её отложенную запись. */
export const removePersistedRiver = (riverId: string) => {
  clearTimeout(timers.get(riverId))
  timers.delete(riverId)
  riversService.delete(riverId).catch(logError('Delete river failed:'))
}
