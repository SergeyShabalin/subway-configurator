'use client'

import { Switch } from '@/components/ui/Switch/Switch'
import { useTranslations } from 'next-intl'

interface StationLabelSectionProps {
  isVisible: boolean
  onVisibleChange: (isVisible: boolean) => void
  disabled: boolean
}

export const StationLabelSection = ({
  isVisible,
  onVisibleChange,
  disabled,
}: StationLabelSectionProps) => {
  const t = useTranslations('EditStation')

  return (
    <Switch
      label={t('showLabel')}
      description={t('showLabelDescription')}
      checked={isVisible}
      onCheckedChange={onVisibleChange}
      disabled={disabled}
    />
  )
}
