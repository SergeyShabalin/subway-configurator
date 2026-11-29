import { riversRepo } from '@/src/lib/indexeddb/repositories'
import type { River } from '@/types/metro'
import { BaseService } from './base.service'

const CONTEXT = {
  save: 'RiversService.save',
  delete: 'RiversService.delete',
} as const

export class RiversService extends BaseService {
  private async run<T>(context: string, fn: () => Promise<T>): Promise<T> {
    try {
      return await fn()
    } catch (error) {
      return this.handleError(error, context)
    }
  }

  async save(river: River): Promise<void> {
    return this.run(CONTEXT.save, () => riversRepo.save(river))
  }

  async delete(riverId: string): Promise<void> {
    return this.run(CONTEXT.delete, () => riversRepo.delete(riverId))
  }
}

export const riversService = new RiversService()
