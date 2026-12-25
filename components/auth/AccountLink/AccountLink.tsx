'use client'

import { AuthIcon } from '@/components/ui/Icons/AuthIcon/AuthIcon'
import { authClient } from '@/src/lib/auth/auth-client'
import { useMetroStore } from '@/store'
import { useTranslations } from 'next-intl'
import styles from './AccountLink.module.css'

export const AccountLink = () => {
  const t = useTranslations('Auth')
  const { data: session, isPending } = authClient.useSession()
  const setOpen = useMetroStore((state) => state.setAuthModalOpen)

  if (isPending) return null

  return (
    <button
      type="button"
      className={styles.link}
      aria-label={session?.user.name || t('signIn')}
      onClick={() => setOpen(true)}
    >
      {session?.user.name ? (
        <span className={styles.label}>{session.user.name}</span>
      ) : (
        <AuthIcon />
      )}
    </button>
  )
}
