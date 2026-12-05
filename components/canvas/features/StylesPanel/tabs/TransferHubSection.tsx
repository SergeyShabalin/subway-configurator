'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import { Switch } from '@/components/ui/Switch/Switch'
import { LINE_CURVATURE_SPEC } from '@/src/lib/styles/lineCurvature'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import { useTransferHubs } from '../hooks/useTransferHubs'
import { useVisualLookup } from '../hooks/useVisualLookup'
import styles from './LabelStyleTab.module.css'
import { LineRangeField } from './LineRangeField'
import { buildHubOptions } from './transferOptions'

export const TransferHubSection = () => {
  const t = useTranslations('TransferStyles')
  const tStyles = useTranslations('StylesPanel')
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)
  const updateHubCurvature = useMetroStore((state) => state.updateHubCurvature)
  const resetHubs = useMetroStore((state) => state.resetHubs)
  const hubs = useTransferHubs()
  const { nameOf, linesOf } = useVisualLookup()

  const [hubKey, setHubKey] = useState('')

  const options = useMemo(() => buildHubOptions(hubs, nameOf, linesOf), [hubs, nameOf, linesOf])

  // Единственный узел выбирается сам, чтобы настройки были видны сразу
  const hub = hubs.find((item) => item.key === hubKey) ?? (hubs.length === 1 ? hubs[0] : undefined)

  const storedCurvature = hub ? roundedHubs?.[hub.key] : undefined
  const isRounded = storedCurvature !== undefined
  const curvature = storedCurvature ?? LINE_CURVATURE_SPEC.fallback

  return (
    <>
      <p className={styles.hint}>{hubs.length ? t('hubsDescription') : t('noHubs')}</p>

      {hubs.length > 0 && (
        <Dropdown
          label={t('hubLabel')}
          value={hub?.key ?? ''}
          options={options}
          placeholder={t('hubPlaceholder')}
          emptyMessage={t('hubPlaceholder')}
          onChange={setHubKey}
          largeList
        />
      )}

      {hub && (
        <>
          <div className={styles.field}>
            <Switch
              label={t('roundedLabel')}
              checked={isRounded}
              onCheckedChange={(checked) =>
                updateHubCurvature(hub.key, checked ? LINE_CURVATURE_SPEC.fallback : undefined)
              }
            />
          </div>

          <LineRangeField
            label={tStyles('lineCurvatureLabel', { value: curvature.toFixed(1) })}
            spec={LINE_CURVATURE_SPEC}
            value={curvature}
            disabled={!isRounded}
            onChange={(value) => updateHubCurvature(hub.key, value)}
          />
        </>
      )}

      <Button variant="soft" onClick={resetHubs} disabled={!roundedHubs}>
        {t('resetHubs')}
      </Button>
    </>
  )
}
