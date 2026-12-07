import type Konva from 'konva'

/** Центрирует текст на опорной точке по его реальному размеру. */
export const centerOnAnchor = (node: Konva.Text | null) => {
  if (!node) return
  node.offsetX(node.width() / 2)
  node.offsetY(node.height() / 2)
}
