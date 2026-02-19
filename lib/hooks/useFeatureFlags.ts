import { useQuery } from '@tanstack/react-query'

interface FeatureFlags {
  graphql_enabled: boolean
  websockets_enabled: boolean
  analytics_enabled: boolean
  advanced_filters: boolean
  export_orders: boolean
}

export function useFeatureFlags() {
  return useQuery<FeatureFlags>({
    queryKey: ['featureFlags'],
    queryFn: async () => {
      // Use the public API endpoint instead of accessing private property
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/v1/feature_flags`)
      return response.json()
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useFeatureFlag(flagName: keyof FeatureFlags) {
  const { data } = useFeatureFlags()
  return data?.[flagName] ?? false
}
