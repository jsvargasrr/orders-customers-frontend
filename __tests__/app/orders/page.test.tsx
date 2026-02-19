import { render, screen, waitFor } from '@testing-library/react'
import OrdersPage from '@/app/orders/page'
import { useOrders } from '@/lib/hooks/useOrders'

jest.mock('@/lib/hooks/useOrders')

describe('OrdersPage', () => {
  const mockUseOrders = useOrders as jest.MockedFunction<typeof useOrders>

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders loading state', () => {
    mockUseOrders.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    } as any)

    render(<OrdersPage />)
    expect(screen.getByText(/loading orders/i)).toBeInTheDocument()
  })

  it('renders orders list', async () => {
    const mockData = {
      orders: [
        {
          id: '1',
          customer_id: 'customer-1',
          product_name: 'Product A',
          quantity: 2,
          price: '10.00',
          total_amount: '20.00',
          status: 'pending',
          order_date: '2026-02-18T10:00:00Z',
          created_at: '2026-02-18T10:00:00Z',
          updated_at: '2026-02-18T10:00:00Z',
        },
      ],
      pagination: {
        current_page: 1,
        per_page: 20,
        total_pages: 1,
        total_count: 1,
        has_next_page: false,
        has_prev_page: false,
      },
    }

    mockUseOrders.mockReturnValue({
      data: mockData,
      isLoading: false,
      error: null,
    } as any)

    render(<OrdersPage />)

    await waitFor(() => {
      expect(screen.getByText(/product a/i)).toBeInTheDocument()
    })
  })

  it('renders error state', () => {
    mockUseOrders.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load'),
    } as any)

    render(<OrdersPage />)
    expect(screen.getByText(/error loading orders/i)).toBeInTheDocument()
  })

  it('renders empty state', () => {
    const mockData = {
      orders: [],
      pagination: {
        current_page: 1,
        per_page: 20,
        total_pages: 0,
        total_count: 0,
        has_next_page: false,
        has_prev_page: false,
      },
    }

    mockUseOrders.mockReturnValue({
      data: mockData,
      isLoading: false,
      error: null,
    } as any)

    render(<OrdersPage />)
    expect(screen.getByText(/no orders found/i)).toBeInTheDocument()
  })
})
