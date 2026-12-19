// Станции без пересадок и не multi-line
export const BASE_RADIUS = 5

// Разноимённые станции, участвующие в пересадках (пунктир между ними)
export const TRANSFER_STATION_RADIUS = 7

// Одноимённые multi-line (несколько линий на одном визуале)
export const MULTI_LINE_BASE_RADIUS = 11

// Толщина обводки по типу станции
export const BASE_STROKE_WIDTH = 2.5
export const TRANSFER_STATION_STROKE_WIDTH = 2.5
export const MULTI_LINE_STROKE_WIDTH = 4

// Капсула одноимённой станции: радиус точки, расстояние между центрами точек,
// отступ точки до края и толщина обводки (до умножения на размер и обводку из стиля)
export const CAPSULE_DOT_RADIUS = 3.5
export const CAPSULE_DOT_GAP = 10
export const CAPSULE_PADDING = 4
export const CAPSULE_STROKE_WIDTH = 3

// Порог смещения, ниже которого drag считается кликом
export const DRAG_THRESHOLD = 2

// Размытие тени при hover
export const HOVER_SHADOW_BLUR = 4

// Минимальный радиус зоны касания в экранных пикселях (диаметр ~44px)
export const MIN_TOUCH_RADIUS_PX = 22
