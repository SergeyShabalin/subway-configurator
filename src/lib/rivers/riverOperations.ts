import type { Point, River } from '@/types/metro'

/** Чистые операции над рекой: без стора, без побочных эффектов. */

export const appendPoint = (river: River, point: Point): River => ({
  ...river,
  points: [...river.points, point],
})

export const insertPoint = (river: River, index: number, point: Point): River => ({
  ...river,
  points: [...river.points.slice(0, index), point, ...river.points.slice(index)],
})

export const movePoint = (river: River, index: number, point: Point): River => ({
  ...river,
  points: river.points.map((p, i) => (i === index ? point : p)),
})

export const removePoint = (river: River, index: number): River => ({
  ...river,
  points: river.points.filter((_, i) => i !== index),
})
