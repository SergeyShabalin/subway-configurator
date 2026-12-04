'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import { Switch } from '@/components/ui/Switch/Switch'
import { LINE_CURVATURE_SPEC } from '@/src/lib/styles/lineCurvature'
import { findTransferHubs } from '@/src/lib/transfers/findTransferHubs'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useVisualLookup } from '../hooks/useVisualLookup'
import styles from './LabelStyleTab.module.css'
import { LineRangeField } from './LineRangeField'
import { buildHubOptions } from './transferOptions'

export const TransferHubSection = () => {
  const t = useTranslations('TransferStyles')
  const tStyles = useTranslations('StylesPanel')
  const visuals = useMetroStore((state) => state.visuals)
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)
  const updateHubCurvature = useMetroStore((state) => state.updateHubCurvature)
  const resetHubs = useMetroStore((state) => state.resetHubs)
  const { nameOf, linesOf } = useVisualLookup()

  const [hubKey, setHubKey] = useState('')

  const hubs = findTransferHubs(visualTransfers, visuals)
  // Единственный узел выбирается сам, чтобы настройки были видны сразу
  const hub = hubs.find((item) => item.key === hubKey) ?? (hubs.length === 1 ? hubs[0] : undefined)
  const options = buildHubOptions(hubs, nameOf, linesOf)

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
