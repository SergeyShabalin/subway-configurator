import type { MapObject, Point } from '@/types/metro'

/** Чистые операции над точками объекта: без стора, без побочных эффектов. */

export const appendPoint = (object: MapObject, point: Point): MapObject => ({
  ...object,
  points: [...object.points, point],
})

export const insertPoint = (object: MapObject, index: number, point: Point): MapObject => ({
  ...object,
  points: [...object.points.slice(0, index), point, ...object.points.slice(index)],
})

export const movePoint = (object: MapObject, index: number, point: Point): MapObject => ({
  ...object,
  points: object.points.map((p, i) => (i === index ? point : p)),
})

export const removePoint = (object: MapObject, index: number): MapObject => ({
  ...object,
  points: object.points.filter((_, i) => i !== index),
})
