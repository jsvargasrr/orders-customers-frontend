export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  // Check if analytics is enabled via feature flag
  // In a real app, you'd check this from context or props
  
  if (typeof window === 'undefined') return

  // Google Analytics
  if ((window as { gtag?: (command: string, event: string, params?: unknown) => void }).gtag) {
    ;(window as { gtag: (command: string, event: string, params?: unknown) => void }).gtag('event', eventName, properties)
  }

  // Segment
  if ((window as { analytics?: { track: (event: string, params?: unknown) => void } }).analytics) {
    ;(window as { analytics: { track: (event: string, params?: unknown) => void } }).analytics.track(eventName, properties)
  }

  // Custom analytics endpoint
  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event: eventName, properties }),
  }).catch(console.error)
}

export function trackPageView(path: string) {
  trackEvent('page_view', { path })
}

export function trackOrderCreated(orderId: string, customerId: string) {
  trackEvent('order_created', { order_id: orderId, customer_id: customerId })
}

export function trackOrderViewed(orderId: string) {
  trackEvent('order_viewed', { order_id: orderId })
}
