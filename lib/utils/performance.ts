// Performance monitoring utilities

export function measurePerformance(name: string, fn: () => void) {
  if (typeof window === 'undefined' || !window.performance) {
    fn()
    return
  }

  const startMark = `${name}-start`
  const endMark = `${name}-end`
  const measureName = name

  performance.mark(startMark)
  fn()
  performance.mark(endMark)
  performance.measure(measureName, startMark, endMark)

  const measure = performance.getEntriesByName(measureName)[0]
  console.log(`Performance [${name}]: ${measure.duration.toFixed(2)}ms`)

  // Clean up
  performance.clearMarks(startMark)
  performance.clearMarks(endMark)
  performance.clearMeasures(measureName)
}

export function reportWebVitals(metric: { name: string; value: number; id: string }) {
  // Send to analytics service
  console.log('Web Vital:', metric)
  
  // Example: Send to analytics
  // if (window.gtag) {
  //   window.gtag('event', metric.name, {
  //     value: Math.round(metric.value),
  //     event_category: 'Web Vitals',
  //     event_label: metric.id,
  //     non_interaction: true,
  //   })
  // }
}
