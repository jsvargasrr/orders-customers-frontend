import { useState, useCallback } from 'react'
import { Locale, getTranslation, defaultLocale } from '@/lib/i18n/config'

export function useTranslation() {
  const [locale, setLocale] = useState<Locale>(defaultLocale)

  const t = useCallback(
    (key: string) => {
      return getTranslation(locale, key)
    },
    [locale]
  )

  const changeLocale = useCallback((newLocale: Locale) => {
    setLocale(newLocale)
    if (typeof window !== 'undefined') {
      localStorage.setItem('locale', newLocale)
    }
  }, [])

  return { t, locale, changeLocale }
}
