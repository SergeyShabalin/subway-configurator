'use client'

import { getTransferStyle } from '@/components/canvas/MetroCanvas/MetroMapLayer/MetroTransfers/utils/getTransferStyle'
import { Button } from '@/components/ui/Button'
import { Dropdown, type DropdownOption } from '@/components/ui/Dropdown'
import { resolveTransferWidthScale, TRANSFER_WIDTH_SPEC } from '@/src/lib/styles/transferStyle'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'
import { useVisualLookup } from '../hooks/useVisualLookup'
import styles from './LabelStyleTab.module.css'
import { LineRangeField } from './LineRangeField'
import { buildTransferOptions } from './transferOptions'

export const TransferLineSection = () => {
  const t = useTranslations('TransferStyles')
  const visualTransfers = useMetroStore((state) => state.visualTransfers)
  const transferWidths = useMetroStore((state) => state.styles.transferWidths)
  const updateTransferStyle = useMetroStore((state) => state.updateTransferStyle)
  const updateTransferWidth = useMetroStore((state) => state.updateTransferWidth)
  const resetTransferWidths = useMetroStore((state) => state.resetTransferWidths)
  const { nameOf, linesOf } = useVisualLookup()

  const [transferId, setTransferId] = useState('')

  // Опций сотни, со значками линий, а секция перерисовывается на каждый тик ползунка
  const options = useMemo(
    () => buildTransferOptions(visualTransfers, nameOf, linesOf),
    [visualTransfers, nameOf, linesOf]
  )

  const transfer = visualTransfers.find((item) => item.id === transferId)
  const styleOptions: Array<DropdownOption<string>> = [
    { value: 'dashed', label: t('styleDashed') },
    { value: 'dotted', label: t('styleDotted') },
    { value: 'solid', label: t('styleSolid') },
    { value: 'bridge', label: t('styleBridge') },
  ]

  const widthScale = resolveTransferWidthScale(transferWidths, transferId)

  return (
    <>
      <p className={styles.hint}>{t('transferDescription')}</p>

      <Dropdown
        label={t('transferLabel')}
        value={transfer?.id ?? ''}
        options={options}
        placeholder={t('transferPlaceholder')}
        emptyMessage={t('transferPlaceholder')}
        onChange={setTransferId}
        largeList
      />

      {transfer && (
        <>
          <Dropdown
            label={t('styleLabel')}
            value={getTransferStyle(transfer.style)}
            options={styleOptions}
            placeholder={t('stylePlaceholder')}
            emptyMessage={t('stylePlaceholder')}
            onChange={(value) => updateTransferStyle(transfer.id, getTransferStyle(value))}
          />

          <LineRangeField
            label={t('widthLabel', { value: widthScale.toFixed(1) })}
            spec={TRANSFER_WIDTH_SPEC}
            value={widthScale}
            onChange={(value) => updateTransferWidth(transfer.id, value)}
          />

          <Button
            variant="soft"
            onClick={() => updateTransferWidth(transfer.id, undefined)}
            disabled={transferWidths?.[transfer.id] === undefined}
          >
            {t('resetTransfer')}
          </Button>
        </>
      )}

      <Button variant="soft" onClick={resetTransferWidths} disabled={!transferWidths}>
        {t('resetAllTransfers')}
      </Button>
    </>
  )
}
