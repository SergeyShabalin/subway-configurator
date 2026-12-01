import type { MapObject } from '@/types/metro'
import { BaseRepository } from './base.repository'

export class ObjectsRepository extends BaseRepository<MapObject> {
  protected storeName = 'objects'
}

export const objectsRepo = new ObjectsRepository()
