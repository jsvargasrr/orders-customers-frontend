import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewOrderPage from '@/app/orders/new/page'
import { useCreateOrder } from '@/lib/hooks/useOrders'

jest.mock('@/lib/hooks/useOrders')
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

const mockUseCreateOrder = useCreateOrder as jest.MockedFunction<typeof useCreateOrder>

describe('NewOrderPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockUseCreateOrder.mockReturnValue({
      mutateAsync: jest.fn().mockResolvedValue({}),
      mutate: jest.fn(),
      isPending: false,
      isError: false,
      error: null,
    } as any)
  })

  it('renders form fields', () => {
    render(<NewOrderPage />)
    
    expect(screen.getByPlaceholderText(/customer id/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/product name/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText('1')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument()
  })

  it('calculates total amount', async () => {
    const user = userEvent.setup()
    render(<NewOrderPage />)
    
    const quantityInput = screen.getByPlaceholderText('1')
    const priceInput = screen.getByPlaceholderText('0.00')
    
    await user.type(quantityInput, '3')
    await user.type(priceInput, '10.50')
    
    await waitFor(() => {
      expect(screen.getByText('$31.50')).toBeInTheDocument()
    })
  })

  it('shows loading state when submitting', () => {
    mockUseCreateOrder.mockReturnValue({
      mutateAsync: jest.fn(),
      mutate: jest.fn(),
      isPending: true,
      isError: false,
      error: null,
    } as any)

    render(<NewOrderPage />)
    expect(screen.getByText(/cargando/i)).toBeInTheDocument()
  })
})
