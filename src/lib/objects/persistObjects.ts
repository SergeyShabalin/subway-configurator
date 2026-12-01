import { objectsService } from '@/src/lib/services'
import type { MapObject } from '@/types/metro'

const PERSIST_DELAY_MS = 300
const timers = new Map<string, ReturnType<typeof setTimeout>>()

const logError = (message: string) => (error: unknown) => console.error(message, error)

/** Запись объекта с debounce на объект: перетаскивание точки не пишет в базу на каждый шаг. */
export const persistObject = (object: MapObject) => {
  clearTimeout(timers.get(object.id))
  timers.set(
    object.id,
    setTimeout(() => {
      timers.delete(object.id)
      objectsService.save(object).catch(logError('Save object failed:'))
    }, PERSIST_DELAY_MS)
  )
}

/** Удаляет объект из базы и отменяет его отложенную запись. */
export const removePersistedObject = (objectId: string) => {
  clearTimeout(timers.get(objectId))
  timers.delete(objectId)
  objectsService.delete(objectId).catch(logError('Delete object failed:'))
}
