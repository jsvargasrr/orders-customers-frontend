import { render, screen } from '@testing-library/react'
import { OrderCard } from '@/components/orders/OrderCard'
import { Order } from '@/types'

const mockOrder: Order = {
  id: '1',
  customer_id: 'customer-123',
  product_name: 'Test Product',
  quantity: 2,
  price: '10.50',
  total_amount: '21.00',
  status: 'pending',
  order_date: '2026-02-18T10:00:00Z',
  created_at: '2026-02-18T10:00:00Z',
  updated_at: '2026-02-18T10:00:00Z',
}

describe('OrderCard', () => {
  it('renders order information', () => {
    render(<OrderCard order={mockOrder} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText(/customer-123/i)).toBeInTheDocument()
    expect(screen.getByText(/quantity: 2/i)).toBeInTheDocument()
    expect(screen.getByText(/price: \$10.50/i)).toBeInTheDocument()
  })

  it('displays correct status badge', () => {
    render(<OrderCard order={mockOrder} />)
    expect(screen.getByText('pending')).toBeInTheDocument()
  })

  it('displays different status colors', () => {
    const deliveredOrder = { ...mockOrder, status: 'delivered' as const }
    const { container } = render(<OrderCard order={deliveredOrder} />)
    
    const statusBadge = container.querySelector('.bg-green-100')
    expect(statusBadge).toBeInTheDocument()
  })
})
