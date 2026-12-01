import { objectsRepo } from '@/src/lib/indexeddb/repositories'
import type { MapObject } from '@/types/metro'
import { BaseService } from './base.service'

const CONTEXT = {
  save: 'ObjectsService.save',
  delete: 'ObjectsService.delete',
} as const

export class ObjectsService extends BaseService {
  private async run<T>(context: string, fn: () => Promise<T>): Promise<T> {
    try {
      return await fn()
    } catch (error) {
      return this.handleError(error, context)
    }
  }

  async save(object: MapObject): Promise<void> {
    return this.run(CONTEXT.save, () => objectsRepo.save(object))
  }

  async delete(objectId: string): Promise<void> {
    return this.run(CONTEXT.delete, () => objectsRepo.delete(objectId))
  }
}

export const objectsService = new ObjectsService()
