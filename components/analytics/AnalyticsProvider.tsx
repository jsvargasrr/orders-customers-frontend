'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useFeatureFlag } from '@/lib/hooks/useFeatureFlags'

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const analyticsEnabled = useFeatureFlag('analytics_enabled')
  const pathname = usePathname()

  useEffect(() => {
    if (!analyticsEnabled) return

    // Track page view
    if (typeof window !== 'undefined' && (window as { gtag?: (command: string, id: string, params: { page_path: string }) => void }).gtag) {
      ;(window as { gtag: (command: string, id: string, params: { page_path: string }) => void }).gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: pathname,
      })
    }
  }, [pathname, analyticsEnabled])

  return <>{children}</>
}
