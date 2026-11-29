'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown, type DropdownOption } from '@/components/ui/Dropdown'
import { Input } from '@/components/ui/Input/Input'
import { Switch } from '@/components/ui/Switch/Switch'
import { RIVER_WIDTH_SPEC } from '@/src/lib/rivers/riverSpec'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'
import panelStyles from '../StylesPanel/StylesPanel.module.css'
import fieldStyles from '../StylesPanel/tabs/LabelStyleTab.module.css'
import { LineRangeField } from '../StylesPanel/tabs/LineRangeField'

export const RiversPanel = () => {
  const t = useTranslations('RiversPanel')
  const rivers = useMetroStore((state) => state.rivers)
  const activeRiverId = useMetroStore((state) => state.activeRiverId)
  const isDrawing = useMetroStore((state) => state.isRiverDrawing)
  const selectRiver = useMetroStore((state) => state.selectRiver)
  const setDrawing = useMetroStore((state) => state.setRiverDrawing)
  const createRiver = useMetroStore((state) => state.createRiver)
  const updateRiver = useMetroStore((state) => state.updateRiver)
  const removePoint = useMetroStore((state) => state.removeRiverPoint)
  const deleteRiver = useMetroStore((state) => state.deleteRiver)

  // Режим рисования перехватывает клики по карте: при уходе с вкладки он выключается
  useEffect(() => () => setDrawing(false), [setDrawing])

  const river = rivers.find((r) => r.id === activeRiverId)

  const options: Array<DropdownOption<string>> = rivers.map((r, index) => ({
    value: r.id,
    label: r.name || t('riverUnnamed', { index: index + 1 }),
  }))

  return (
    <div className={panelStyles.content}>
      <p className={fieldStyles.hint}>{t('description')}</p>

      <Dropdown
        label={t('riverLabel')}
        value={river?.id ?? ''}
        options={options}
        placeholder={t('riverPlaceholder')}
        emptyMessage={t('riverPlaceholder')}
        onChange={selectRiver}
        largeList
      />

      <Button variant="soft" onClick={createRiver}>
        {t('newRiver')}
      </Button>

      {river && (
        <>
          <div className={fieldStyles.field}>
            <Input
              type="text"
              label={t('nameLabel')}
              value={river.name}
              onChange={(e) => updateRiver(river.id, { name: e.target.value })}
            />
          </div>

          <LineRangeField
            label={t('widthLabel', { value: river.width })}
            spec={RIVER_WIDTH_SPEC}
            value={river.width}
            onChange={(value) => updateRiver(river.id, { width: value })}
          />

          <div className={fieldStyles.field}>
            <Switch
              label={t('closedLabel')}
              checked={river.isClosed}
              onCheckedChange={(checked) => updateRiver(river.id, { isClosed: checked })}
            />
          </div>

          <div className={fieldStyles.field}>
            <Switch label={t('drawLabel')} checked={isDrawing} onCheckedChange={setDrawing} />
          </div>

          <Button
            variant="soft"
            onClick={() => removePoint(river.id, river.points.length - 1)}
            disabled={river.points.length === 0}
          >
            {t('undoPoint')}
          </Button>

          <Button variant="soft" onClick={() => deleteRiver(river.id)}>
            {t('deleteRiver')}
          </Button>
        </>
      )}
    </div>
  )
}
