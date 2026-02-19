'use client'

import { useTranslation } from '@/lib/hooks/useTranslation'
import { locales } from '@/lib/i18n/config'

export function LocaleSwitcher() {
  const { locale, changeLocale } = useTranslation()

  return (
    <select
      value={locale}
      onChange={(e) => changeLocale(e.target.value as typeof locale)}
      className="px-3 py-1 border rounded-md bg-white dark:bg-gray-900"
    >
      {locales.map((loc) => (
        <option key={loc} value={loc}>
          {loc.toUpperCase()}
        </option>
      ))}
    </select>
  )
}
