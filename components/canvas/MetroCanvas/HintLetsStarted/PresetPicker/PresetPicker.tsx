'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown, type DropdownOption } from '@/components/ui/Dropdown'
import { getPresetName } from '@/src/lib/mapPresets/mapPresets'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { useMapPresets } from './hooks/useMapPresets'
import { usePresetImport } from './hooks/usePresetImport'
import styles from './PresetPicker.module.css'

export const PresetPicker = () => {
  const t = useTranslations('MetroCanvas')
  const locale = useLocale()
  const presets = useMapPresets()
  const { importPreset, isLoading, error } = usePresetImport()
  const [presetId, setPresetId] = useState('')

  if (presets.length === 0) return null

  const options: Array<DropdownOption<string>> = presets.map((preset) => ({
    value: preset.id,
    label: getPresetName(preset, locale),
  }))
  const selected = presets.find((preset) => preset.id === presetId)

  return (
    <div className={styles.picker}>
      <span className={styles.divider}>{t('hintPresetsOr')}</span>

      <Dropdown
        label={t('presetsLabel')}
        value={presetId}
        options={options}
        placeholder={t('presetsPlaceholder')}
        emptyMessage={t('presetsPlaceholder')}
        onChange={setPresetId}
        disabled={isLoading}
        searchable={false}
      />

      <Button
        variant="soft"
        onClick={() => selected && importPreset(selected)}
        disabled={!selected || isLoading}
      >
        {isLoading ? t('presetsLoading') : t('presetsLoad')}
      </Button>

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}
    </div>
  )
}
