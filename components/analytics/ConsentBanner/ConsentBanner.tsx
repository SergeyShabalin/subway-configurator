'use client'

import { Button } from '@/components/ui/Button'
import { useAnalyticsConsent } from '@/hooks/useAnalyticsConsent'
import { useTranslations } from 'next-intl'
import styles from './ConsentBanner.module.css'

export const ConsentBanner = () => {
  const t = useTranslations('ConsentBanner')
  const { consent, isMounted, grant, deny } = useAnalyticsConsent()

  // До монтирования выбор неизвестен, поэтому баннер не рисуем (без мигания при гидрации)
  if (!isMounted || consent !== null) return null

  return (
    <section className={styles.banner} aria-labelledby="consent-banner-title">
      <h2 id="consent-banner-title" className={styles.title}>
        {t('title')}
      </h2>
      <p className={styles.text}>{t('text')}</p>
      <div className={styles.actions}>
        <Button variant="soft" size="small" title={t('decline')} onClick={deny} />
        <Button size="small" title={t('accept')} onClick={grant} />
      </div>
    </section>
  )
}
