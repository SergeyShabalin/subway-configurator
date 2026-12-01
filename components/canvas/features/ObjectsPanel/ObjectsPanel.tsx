'use client'

import { Button } from '@/components/ui/Button'
import { Dropdown, type DropdownOption } from '@/components/ui/Dropdown'
import { ParkIcon, RiverIcon } from '@/components/ui/Icons'
import { IconTabs, type IconTabItem } from '@/components/ui/IconTabs/IconTabs'
import { Input } from '@/components/ui/Input/Input'
import { Switch } from '@/components/ui/Switch/Switch'
import { OBJECT_WIDTH_SPEC } from '@/src/lib/objects/objectSpec'
import { useMetroStore } from '@/store'
import type { MapObjectKind } from '@/types/metro'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import panelStyles from '../StylesPanel/StylesPanel.module.css'
import fieldStyles from '../StylesPanel/tabs/LabelStyleTab.module.css'
import { LineRangeField } from '../StylesPanel/tabs/LineRangeField'

interface KindKeys {
  tab: string
  description: string
  label: string
  placeholder: string
  unnamed: string
  create: string
  remove: string
}

const KIND_KEYS: Record<MapObjectKind, KindKeys> = {
  river: {
    tab: 'tabRiver',
    description: 'riverDescription',
    label: 'riverLabel',
    placeholder: 'riverPlaceholder',
    unnamed: 'riverUnnamed',
    create: 'newRiver',
    remove: 'deleteRiver',
  },
  park: {
    tab: 'tabPark',
    description: 'parkDescription',
    label: 'parkLabel',
    placeholder: 'parkPlaceholder',
    unnamed: 'parkUnnamed',
    create: 'newPark',
    remove: 'deletePark',
  },
}

export const ObjectsPanel = () => {
  const t = useTranslations('ObjectsPanel')
  const objects = useMetroStore((state) => state.objects)
  const activeObjectId = useMetroStore((state) => state.activeObjectId)
  const isDrawing = useMetroStore((state) => state.isObjectDrawing)
  const selectObject = useMetroStore((state) => state.selectObject)
  const setDrawing = useMetroStore((state) => state.setObjectDrawing)
  const createObject = useMetroStore((state) => state.createObject)
  const updateObject = useMetroStore((state) => state.updateObject)
  const removePoint = useMetroStore((state) => state.removeObjectPoint)
  const deleteObject = useMetroStore((state) => state.deleteObject)

  const [kind, setKind] = useState<MapObjectKind>('river')

  // Режим рисования перехватывает клики по карте: при уходе с вкладки он выключается
  useEffect(() => () => setDrawing(false), [setDrawing])

  const keys = KIND_KEYS[kind]
  const kindObjects = objects.filter((o) => o.kind === kind)
  const object = kindObjects.find((o) => o.id === activeObjectId)

  const tabs: Array<IconTabItem<MapObjectKind>> = [
    { value: 'river', label: t(KIND_KEYS.river.tab), icon: <RiverIcon /> },
    { value: 'park', label: t(KIND_KEYS.park.tab), icon: <ParkIcon /> },
  ]

  const options: Array<DropdownOption<string>> = kindObjects.map((o, index) => ({
    value: o.id,
    label: o.name || t(keys.unnamed, { index: index + 1 }),
  }))

  const handleKindChange = (next: MapObjectKind) => {
    setDrawing(false)
    selectObject(null)
    setKind(next)
  }

  return (
    <div className={panelStyles.content}>
      <IconTabs value={kind} tabs={tabs} onChange={handleKindChange} />

      <p className={fieldStyles.hint}>{t(keys.description)}</p>

      <Dropdown
        label={t(keys.label)}
        value={object?.id ?? ''}
        options={options}
        placeholder={t(keys.placeholder)}
        emptyMessage={t(keys.placeholder)}
        onChange={selectObject}
        largeList
      />

      <Button variant="soft" onClick={() => createObject(kind)}>
        {t(keys.create)}
      </Button>

      {object && (
        <>
          <div className={fieldStyles.field}>
            <Input
              type="text"
              label={t('nameLabel')}
              value={object.name}
              onChange={(e) => updateObject(object.id, { name: e.target.value })}
            />
          </div>

          <LineRangeField
            label={t('widthLabel', { value: object.width })}
            spec={OBJECT_WIDTH_SPEC[kind]}
            value={object.width}
            onChange={(value) => updateObject(object.id, { width: value })}
          />

          {kind === 'river' && (
            <div className={fieldStyles.field}>
              <Switch
                label={t('closedLabel')}
                checked={object.isClosed}
                onCheckedChange={(checked) => updateObject(object.id, { isClosed: checked })}
              />
            </div>
          )}

          <div className={fieldStyles.field}>
            <Switch label={t('drawLabel')} checked={isDrawing} onCheckedChange={setDrawing} />
          </div>

          <Button
            variant="soft"
            onClick={() => removePoint(object.id, object.points.length - 1)}
            disabled={object.points.length === 0}
          >
            {t('undoPoint')}
          </Button>

          <Button
            variant="soft"
            onClick={() => updateObject(object.id, { labelOffset: undefined })}
            disabled={!object.labelOffset}
          >
            {t('resetLabel')}
          </Button>

          <Button variant="soft" onClick={() => deleteObject(object.id)}>
            {t(keys.remove)}
          </Button>
        </>
      )}
    </div>
  )
}
