import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useOrders, useCreateOrder } from '@/lib/hooks/useOrders'
import { apiClient } from '@/lib/api/client'

// Mock apiClient
jest.mock('@/lib/api/client', () => ({
  apiClient: {
    orders: {
      list: jest.fn(),
      create: jest.fn(),
    },
  },
}))

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('useOrders', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('fetches orders successfully', async () => {
    const mockData = {
      orders: [],
      pagination: { current_page: 1, total_count: 0 },
    }
    ;(apiClient.orders.list as jest.Mock).mockResolvedValue({ data: mockData })

    const { result } = renderHook(() => useOrders(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data).toEqual(mockData)
  })

  it('handles errors', async () => {
    ;(apiClient.orders.list as jest.Mock).mockRejectedValue(new Error('Network error'))

    const { result } = renderHook(() => useOrders(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.isError).toBe(true)
    })
  })
})

describe('useCreateOrder', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('creates order successfully', async () => {
    const mockOrder = { id: '1', customer_id: '123' }
    ;(apiClient.orders.create as jest.Mock).mockResolvedValue({ data: mockOrder })

    const { result } = renderHook(() => useCreateOrder(), {
      wrapper: createWrapper(),
    })

    result.current.mutate({
      customer_id: '123',
      product_name: 'Test',
      quantity: 1,
      price: 10,
    })

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })
  })
})
