import type { LineBadgeOffsets, LineType } from '@/types/metro'

export interface LineInput {
  id: string | number
  name: string
  color: string
  isCircular?: boolean
  type?: LineType
  lineBadge?: string
  badgeOffsets?: LineBadgeOffsets
  visualStationIds?: Array<string>
  logicalStationIds?: Array<string>
}

export interface LogicStationInput {
  id: string | number
  name: string
  visualId?: string
}

export interface VisualStationInput {
  id: string | number
  x: number
  y: number
  labelOffset?: { x: number; y: number }
  connections: Array<string>
  isLabelHidden?: boolean
}

export interface SegmentInput {
  id: string | number
  fromStationId: string
  toStationId: string
  lineId?: string
  timeMinutes: number
}

export interface TransferInput {
  id: string
  fromVisualId: string
  toVisualId: string
  timeMinutes: number
  style?: string
}

export interface MetroDataInput {
  lines: Record<string, LineInput>
  logic: {
    stations: Record<string, LogicStationInput>
    segments: Record<string, SegmentInput>
  }
  visuals: {
    stations: Record<string, VisualStationInput>
  }
  connections?: {
    visualToLogical?: Record<string, Array<string>>
    visualTransfers?: Record<string, TransferInput>
  }
  objects?: unknown
  /** Старый формат: только реки. Читается как объекты вида `river`. */
  rivers?: unknown
  styles?: unknown
}

export interface LineRecord {
  id: string
  name: string
  color: string
  is_circular: number
  type: LineType
  lineBadge?: string
  badgeOffsets?: LineBadgeOffsets
  visualStationIds: Array<string>
  logicalStationIds: Array<string>
}

export interface StationRecord {
  id: string
  name: string
  line_id: string
}

export interface VisualRecord {
  id: string
  x: number
  y: number
  labelOffset: { x: number; y: number }
  is_transfer: number
  isLabelHidden?: boolean
}

export interface SegmentRecord {
  id: string
  from_station_id: string
  to_station_id: string
  line_id: string
  time_minutes: number
}

export interface ImportSummary {
  lines: number
  stations: number
  visuals: number
}

export type TranslationParams = Record<string, string | number | Date>

export type ErrorKey =
  | 'missingField'
  | 'linesNotObject'
  | 'logicStationsMissing'
  | 'logicSegmentsMissing'
  | 'visualsStationsMissing'
  | 'noLines'
  | 'lineInvalid'
  | 'notJson'
  | 'unknown'

export class MetroDataError extends Error {
  constructor(
    public readonly key: ErrorKey,
    public readonly params?: TranslationParams
  ) {
    super(key)
    this.name = 'MetroDataError'
  }
}
