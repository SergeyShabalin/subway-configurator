import { MetroDataError, type ErrorKey, type MetroDataInput, type TranslationParams } from './types'

interface ValidationRule {
  check: (data: Partial<MetroDataInput>) => boolean
  key: ErrorKey
  params?: (data: Partial<MetroDataInput>) => TranslationParams
}

const hasField = (data: Record<string, unknown>, field: string) =>
  data[field] !== undefined && data[field] !== null

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const validateLines = (data: Partial<MetroDataInput>): Array<{ id: string; field: string }> => {
  const problems: Array<{ id: string; field: string }> = []
  if (!isObject(data.lines)) return problems

  for (const [id, line] of Object.entries(data.lines)) {
    if (!line?.id) problems.push({ id, field: 'Id' })
    if (!line?.name) problems.push({ id, field: 'Name' })
    if (!line?.color) problems.push({ id, field: 'Color' })
    if (!Array.isArray(line?.visualStationIds)) {
      problems.push({ id, field: 'VisualStationIds' })
    }
    if (!Array.isArray(line?.logicalStationIds)) {
      problems.push({ id, field: 'LogicalStationIds' })
    }
  }

  return problems
}

const VALIDATION_RULES: Array<ValidationRule> = [
  {
    check: (d) => hasField(d as Record<string, unknown>, 'lines'),
    key: 'missingField',
    params: () => ({ field: 'lines' }),
  },
  {
    check: (d) => hasField(d as Record<string, unknown>, 'logic'),
    key: 'missingField',
    params: () => ({ field: 'logic' }),
  },
  {
    check: (d) => hasField(d as Record<string, unknown>, 'visuals'),
    key: 'missingField',
    params: () => ({ field: 'visuals' }),
  },
  {
    check: (d) => isObject(d.lines),
    key: 'linesNotObject',
  },
  {
    check: (d) => isObject(d?.logic?.stations),
    key: 'logicStationsMissing',
  },
  {
    check: (d) => isObject(d?.logic?.segments),
    key: 'logicSegmentsMissing',
  },
  {
    check: (d) => isObject(d?.visuals?.stations),
    key: 'visualsStationsMissing',
  },
  {
    check: (d) => Object.keys(d.lines ?? {}).length > 0,
    key: 'noLines',
  },
  {
    check: (d) => validateLines(d).length === 0,
    key: 'lineInvalid',
  },
]

/** Проверяет разобранный JSON и возвращает его как данные карты. Бросает `MetroDataError`. */
export const parseMetroData = (raw: unknown): MetroDataInput => {
  if (!isObject(raw)) throw new MetroDataError('notJson')

  const data = raw as Partial<MetroDataInput>

  for (const rule of VALIDATION_RULES) {
    if (!rule.check(data)) {
      throw new MetroDataError(rule.key, rule.params?.(data))
    }
  }

  return data as MetroDataInput
}
