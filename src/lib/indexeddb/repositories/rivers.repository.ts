import type { River } from '@/types/metro'
import { BaseRepository } from './base.repository'

export class RiversRepository extends BaseRepository<River> {
  protected storeName = 'rivers'
}

export const riversRepo = new RiversRepository()
