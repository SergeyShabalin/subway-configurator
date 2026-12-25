'use client'

import { Button } from '@/components/ui/Button/Button'
import { Input } from '@/components/ui/Input/Input'
import { Modal } from '@/components/ui/Modal/Modal'
import { authClient } from '@/src/lib/auth/auth-client'
import { useTranslations } from 'next-intl'
import styles from './AuthForm.module.css'
import { useAuthForm, type AuthMode } from './useAuthForm'

const TITLE_KEY = {
  signIn: 'signIn',
  signUp: 'signUp',
  code: 'codeTitle',
  verify: 'codeTitle',
} as const satisfies Record<AuthMode, string>

const SUBMIT_KEY = {
  signIn: 'signIn',
  signUp: 'signUp',
  code: 'sendCode',
  verify: 'signIn',
} as const satisfies Record<AuthMode, string>

export const AuthForm = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations('Auth')
  const { data: session, isPending: isSessionPending } = authClient.useSession()
  const { mode, email, errorKey, isPending, changeMode, submit, resendCode, signInWithGoogle } =
    useAuthForm(onClose)
  const isSignUp = mode === 'signUp'
  const isVerify = mode === 'verify'
  const hasPassword = mode === 'signIn' || isSignUp

  if (isSessionPending) return null

  if (session) {
    return (
      <Modal isOpen size="small" title={session.user.name || session.user.email} onClose={onClose}>
        <div className={styles.form}>
          <p className={styles.notice}>{session.user.email}</p>
          <Button size="large" title={t('signOut')} onClick={() => authClient.signOut()} />
        </div>
      </Modal>
    )
  }

  return (
    <Modal
      isOpen
      size="small"
      title={t(TITLE_KEY[mode])}
      onClose={onClose}
      disableClose={isPending}
    >
      <form className={styles.form} onSubmit={submit}>
        {isSignUp && (
          <div className={styles.field}>
            <Input label={t('name')} name="name" autoComplete="name" required />
          </div>
        )}

        {isVerify ? (
          <>
            <p className={styles.notice}>{t('codeSent', { email })}</p>
            <div className={styles.field}>
              <Input
                key="otp"
                label={t('code')}
                name="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
              />
            </div>
          </>
        ) : (
          <div className={styles.field}>
            <Input
              key="email"
              type="email"
              label={t('email')}
              name="email"
              autoComplete="email"
              defaultValue={email}
              required
            />
          </div>
        )}

        {hasPassword && (
          <div className={styles.field}>
            <Input
              type="password"
              label={t('password')}
              name="password"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              minLength={isSignUp ? 8 : undefined}
              required
            />
          </div>
        )}

        {errorKey && (
          <p className={styles.error} role="alert">
            {t(`errors.${errorKey}`)}
          </p>
        )}

        <Button type="submit" size="large" title={t(SUBMIT_KEY[mode])} loading={isPending} />

        {isVerify ? (
          <>
            <Button
              variant="ghost"
              title={t('resendCode')}
              onClick={resendCode}
              disabled={isPending}
            />
            <Button variant="ghost" title={t('changeEmail')} onClick={() => changeMode('code')} />
          </>
        ) : (
          <>
            <Button
              variant="outline"
              size="large"
              title={t('google')}
              onClick={signInWithGoogle}
              disabled={isPending}
            />
            <Button
              variant="outline"
              size="large"
              title={t(mode === 'code' ? 'withPassword' : 'withCode')}
              onClick={() => changeMode(mode === 'code' ? 'signIn' : 'code')}
            />
            <Button
              variant="ghost"
              title={t(isSignUp ? 'haveAccount' : 'noAccount')}
              onClick={() => changeMode(isSignUp ? 'signIn' : 'signUp')}
            />
          </>
        )}
      </form>
    </Modal>
  )
}
