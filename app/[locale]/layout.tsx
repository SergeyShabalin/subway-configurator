import type { Metadata } from 'next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { AnalyticsTracker } from '@/components/analytics/AnalyticsTracker'
import { ConsentBanner } from '@/components/analytics/ConsentBanner/ConsentBanner'
import { AccountLink } from '@/components/auth/AccountLink/AccountLink'
import { AuthModal } from '@/components/auth/AuthModal/AuthModal'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher/LanguageSwitcher'
import { routing } from '@/i18n/routing'
import { MetroStoreProvider } from '@/providers/MetroStoreProvider'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })

  return {
    title: t('title'),
    description: t('description'),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <MetroStoreProvider>
        <LanguageSwitcher />
        <AccountLink />
        {children}
        <Suspense>
          <AuthModal />
        </Suspense>
        <ConsentBanner />
        <AnalyticsTracker />
      </MetroStoreProvider>
    </NextIntlClientProvider>
  )
}
