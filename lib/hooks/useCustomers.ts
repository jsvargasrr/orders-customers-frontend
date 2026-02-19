import { useQuery } from '@tanstack/react-query'
import { apiClient, Customer } from '@/lib/api/client'

export function useCustomer(id: string) {
  return useQuery({
    queryKey: ['customers', id],
    queryFn: async () => {
      const response = await apiClient.customers.get(id)
      return response.data as Customer
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useSearchCustomers(query: string) {
  return useQuery({
    queryKey: ['customers', 'search', query],
    queryFn: async () => {
      // This would need to be implemented in the backend
      // For now, return empty array
      return []
    },
    enabled: query.length > 2,
  })
}
