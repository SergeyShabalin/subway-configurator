'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import { Switch } from '@/components/ui/Switch/Switch'
import { HUB_PADDING_SPEC } from '@/src/lib/styles/transferStyle'
import { findTransferHubs } from '@/src/lib/transfers/findTransferHubs'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import styles from './LabelStyleTab.module.css'
import { LineRangeField } from './LineRangeField'
import { buildHubOptions, createVisualNamer } from './transferOptions'

export const TransferHubSection = () => {
  const t = useTranslations('TransferStyles')
  const visuals = useMetroStore((state) => state.visuals)
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const visualToStations = useMetroStore((state) => state.visualToStations)
  const stationsById = useMetroStore((state) => state.stationsById)
  const roundedHubs = useMetroStore((state) => state.styles.roundedHubs)
  const updateHubPadding = useMetroStore((state) => state.updateHubPadding)
  const resetHubs = useMetroStore((state) => state.resetHubs)

  const [hubKey, setHubKey] = useState('')

  const hubs = findTransferHubs(visualTransfers, visuals)
  const hub = hubs.find((item) => item.key === hubKey)
  const options = buildHubOptions(hubs, createVisualNamer(visualToStations, stationsById))

  const padding = hub ? roundedHubs?.[hub.key] : undefined
  const isRounded = padding !== undefined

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
                updateHubPadding(hub.key, checked ? HUB_PADDING_SPEC.fallback : undefined)
              }
            />
          </div>

          {isRounded && (
            <LineRangeField
              label={t('paddingLabel', { value: padding })}
              spec={HUB_PADDING_SPEC}
              value={padding}
              onChange={(value) => updateHubPadding(hub.key, value)}
            />
          )}
        </>
      )}

      <Button variant="soft" onClick={resetHubs} disabled={!roundedHubs}>
        {t('resetHubs')}
      </Button>
    </>
  )
}
