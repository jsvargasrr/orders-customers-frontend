import { render, screen } from '@testing-library/react'
import { Input } from '@/components/ui/Input'
import userEvent from '@testing-library/user-event'

describe('Input', () => {
  it('renders input with label', () => {
    render(<Input label="Email" />)
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
  })

  it('renders input without label', () => {
    render(<Input placeholder="Enter text" />)
    expect(screen.getByPlaceholderText(/enter text/i)).toBeInTheDocument()
  })

  it('displays error message', () => {
    render(<Input error="This field is required" />)
    expect(screen.getByText(/this field is required/i)).toBeInTheDocument()
  })

  it('handles user input', async () => {
    const user = userEvent.setup()
    render(<Input label="Name" />)
    
    const input = screen.getByLabelText(/name/i)
    await user.type(input, 'John Doe')
    
    expect(input).toHaveValue('John Doe')
  })

  it('disables input when disabled', () => {
    render(<Input disabled />)
    expect(screen.getByRole('textbox')).toBeDisabled()
  })
})
