'use client'

import { AuthForm } from '@/components/auth/AuthForm/AuthForm'
import { useRouter } from '@/i18n/navigation'
import { useMetroStore } from '@/store'
import { useSearchParams } from 'next/navigation'

export const AuthModal = () => {
  const router = useRouter()
  // Google возвращает с ?error=..., тогда открываем окно снова
  const hasError = useSearchParams().has('error')
  const isOpen = useMetroStore((state) => state.isAuthModalOpen)
  const setOpen = useMetroStore((state) => state.setAuthModalOpen)

  if (!isOpen && !hasError) return null

  const close = () => {
    setOpen(false)
    if (hasError) router.replace('/')
  }

  return <AuthForm onClose={close} />
}
