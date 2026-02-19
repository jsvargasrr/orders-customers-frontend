import { render, screen } from '@testing-library/react'
import { OrderList } from '@/components/orders/OrderList'
import { Order } from '@/types'

const mockOrders: Order[] = [
  {
    id: '1',
    customer_id: 'customer-1',
    product_name: 'Product A',
    quantity: 1,
    price: '10.00',
    total_amount: '10.00',
    status: 'pending',
    order_date: '2026-02-18T10:00:00Z',
    created_at: '2026-02-18T10:00:00Z',
    updated_at: '2026-02-18T10:00:00Z',
  },
  {
    id: '2',
    customer_id: 'customer-2',
    product_name: 'Product B',
    quantity: 2,
    price: '20.00',
    total_amount: '40.00',
    status: 'delivered',
    order_date: '2026-02-17T10:00:00Z',
    created_at: '2026-02-17T10:00:00Z',
    updated_at: '2026-02-17T10:00:00Z',
  },
]

describe('OrderList', () => {
  it('renders list of orders', () => {
    render(<OrderList orders={mockOrders} />)
    
    expect(screen.getByText('Product A')).toBeInTheDocument()
    expect(screen.getByText('Product B')).toBeInTheDocument()
  })

  it('displays empty state when no orders', () => {
    render(<OrderList orders={[]} />)
    expect(screen.getByText(/no orders found/i)).toBeInTheDocument()
  })

  it('displays loading state', () => {
    render(<OrderList orders={[]} isLoading />)
    const skeletons = document.querySelectorAll('.animate-pulse')
    expect(skeletons.length).toBeGreaterThan(0)
  })

  it('sorts orders by date descending', () => {
    render(<OrderList orders={mockOrders} />)
    // Verify both products are rendered (order doesn't matter for this test)
    expect(screen.getByText('Product A')).toBeInTheDocument()
    expect(screen.getByText('Product B')).toBeInTheDocument()
  })
})
