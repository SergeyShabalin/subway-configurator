/** Готовая карта из `public/maps`. */
export interface MapPreset {
  id: string
  /** Имя файла внутри `public/maps`. */
  file: string
  /** Название по коду локали (ru, en, es). */
  names: Record<string, string>
}

const PRESETS_DIR = '/maps'
const MANIFEST_FILE = 'index.json'
const FALLBACK_LOCALE = 'en'

const fetchJson = async (file: string): Promise<unknown> => {
  const response = await fetch(`${PRESETS_DIR}/${file}`)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export const mapPresetsService = {
  async getList(): Promise<Array<MapPreset>> {
    const manifest = await fetchJson(MANIFEST_FILE)
    return Array.isArray(manifest) ? (manifest as Array<MapPreset>) : []
  },

  getData(preset: MapPreset): Promise<unknown> {
    return fetchJson(preset.file)
  },
}

export const getPresetName = (preset: MapPreset, locale: string): string =>
  preset.names[locale] ?? preset.names[FALLBACK_LOCALE] ?? preset.id
