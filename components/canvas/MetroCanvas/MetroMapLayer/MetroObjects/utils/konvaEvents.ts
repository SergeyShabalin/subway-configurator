import type Konva from 'konva'

export const stopBubble = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
  e.cancelBubble = true
}

export const setCursor = (e: Konva.KonvaEventObject<MouseEvent>, cursor: string) => {
  const stage = e.target.getStage()
  if (stage) stage.container().style.cursor = cursor
}
