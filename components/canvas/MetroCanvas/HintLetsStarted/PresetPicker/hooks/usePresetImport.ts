import { mapPresetsService, type MapPreset } from '@/src/lib/mapPresets/mapPresets'
import { importMetroJson, MetroDataError } from '@/src/lib/metroImport'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

export const usePresetImport = () => {
  const t = useTranslations('MetroCanvas')
  const tUpload = useTranslations('UploadJson')
  const loadData = useMetroStore((state) => state.loadData)

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const resolveError = (cause: unknown): string =>
    cause instanceof MetroDataError
      ? tUpload(`errors.${cause.key}`, cause.params)
      : t('presetsError')

  const importPreset = async (preset: MapPreset) => {
    setIsLoading(true)
    setError(null)

    try {
      await importMetroJson(await mapPresetsService.getData(preset))
      await loadData()
      // Как и после загрузки файла: перезагрузка заново центрирует холст по новой карте
      window.location.reload()
    } catch (cause) {
      console.error('Preset import failed:', cause)
      setError(resolveError(cause))
      setIsLoading(false)
    }
  }

  return { importPreset, isLoading, error }
}
