import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, CreateOrderData } from '@/lib/api/client'

export function useOrders(params?: { customer_id?: string; page?: number; per_page?: number }) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: async () => {
      const response = await apiClient.orders.list(params)
      return response.data
    },
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateOrderData) => {
      const response = await apiClient.orders.create(data)
      return response.data
    },
    onSuccess: () => {
      // Invalidate orders list to refetch
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    },
  })
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ['orders', id],
    queryFn: async () => {
      const response = await apiClient.orders.get(id)
      return response.data
    },
    enabled: !!id,
  })
}
