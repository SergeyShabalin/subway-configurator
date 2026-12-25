import { authClient } from '@/src/lib/auth/auth-client'
import { useLocale } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { useState, type FormEvent } from 'react'

export type AuthMode = 'signIn' | 'signUp' | 'code' | 'verify'
export type AuthErrorKey =
  | 'invalidCredentials'
  | 'userExists'
  | 'invalidCode'
  | 'codeExpired'
  | 'tooManyRequests'
  | 'google'
  | 'unknown'

const ERROR_KEYS: Record<string, AuthErrorKey> = {
  INVALID_EMAIL_OR_PASSWORD: 'invalidCredentials',
  USER_ALREADY_EXISTS: 'userExists',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'userExists',
  INVALID_OTP: 'invalidCode',
  OTP_EXPIRED: 'codeExpired',
  TOO_MANY_ATTEMPTS: 'tooManyRequests',
}

interface AuthError {
  code?: string
  message?: string
  status: number
}

const toErrorKey = ({ code, status }: AuthError): AuthErrorKey =>
  status === 429 ? 'tooManyRequests' : (ERROR_KEYS[code ?? ''] ?? 'unknown')

export const useAuthForm = (onSuccess: () => void) => {
  const locale = useLocale()
  const hasGoogleError = useSearchParams().has('error')
  const [mode, setMode] = useState<AuthMode>('signIn')
  const [email, setEmail] = useState('')
  const [errorKey, setErrorKey] = useState<AuthErrorKey | null>(hasGoogleError ? 'google' : null)
  const [isPending, setIsPending] = useState(false)

  const changeMode = (next: AuthMode) => {
    setMode(next)
    setErrorKey(null)
  }

  /** Общая обёртка запросов: блокирует кнопки и показывает ошибку. */
  const run = async (request: () => Promise<{ error: AuthError | null }>, onDone?: () => void) => {
    setIsPending(true)
    setErrorKey(null)

    try {
      const { error } = await request()

      if (error) {
        console.error('[auth]', error.status, error.code, error.message)
        setErrorKey(toErrorKey(error))
      } else {
        onDone?.()
      }
    } catch (error) {
      console.error('[auth]', error)
      setErrorKey('unknown')
    } finally {
      setIsPending(false)
    }
  }

  const sendCode = (address: string) =>
    run(
      () => authClient.emailOtp.sendVerificationOtp({ email: address, type: 'sign-in' }),
      () => setMode('verify')
    )

  const signInWithGoogle = () =>
    run(() =>
      authClient.signIn.social({
        provider: 'google',
        callbackURL: `/${locale}`,
        errorCallbackURL: `/${locale}`,
      })
    )

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const read = (field: string) => String(data.get(field) ?? '').trim()
    const password = String(data.get('password') ?? '')

    if (mode === 'verify') {
      void run(() => authClient.signIn.emailOtp({ email, otp: read('otp') }), onSuccess)
      return
    }

    const address = read('email')
    setEmail(address)

    if (mode === 'code') void sendCode(address)
    else if (mode === 'signIn') {
      void run(() => authClient.signIn.email({ email: address, password }), onSuccess)
    } else {
      void run(
        () => authClient.signUp.email({ email: address, password, name: read('name') }),
        onSuccess
      )
    }
  }

  const resendCode = () => sendCode(email)

  return { mode, email, errorKey, isPending, changeMode, submit, resendCode, signInWithGoogle }
}
