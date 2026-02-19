import { useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api/client'

export function usePrefetchOrders() {
  const queryClient = useQueryClient()

  const prefetchNextPage = (currentPage: number, customerId?: string) => {
    queryClient.prefetchQuery({
      queryKey: ['orders', { customer_id: customerId, page: currentPage + 1, per_page: 20 }],
      queryFn: async () => {
        const response = await apiClient.orders.list({
          customer_id: customerId,
          page: currentPage + 1,
          per_page: 20,
        })
        return response.data
      },
      staleTime: 60 * 1000, // 1 minute
    })
  }

  return { prefetchNextPage }
}
