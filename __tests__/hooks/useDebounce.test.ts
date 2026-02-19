import { renderHook, act, waitFor } from '@testing-library/react'
import { useDebounce } from '@/lib/hooks/useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('test', 500))
    expect(result.current).toBe('test')
  })

  it('debounces value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'test', delay: 500 } }
    )

    expect(result.current).toBe('test')

    act(() => {
      rerender({ value: 'updated', delay: 500 })
    })
    
    expect(result.current).toBe('test') // Still old value

    act(() => {
      jest.advanceTimersByTime(500)
    })
    
    await waitFor(() => {
      expect(result.current).toBe('updated')
    })
  })

  it('respects custom delay', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'test', delay: 1000 } }
    )

    act(() => {
      rerender({ value: 'updated', delay: 1000 })
    })
    
    act(() => {
      jest.advanceTimersByTime(500)
    })
    
    expect(result.current).toBe('test') // Still old value

    act(() => {
      jest.advanceTimersByTime(500)
    })
    
    await waitFor(() => {
      expect(result.current).toBe('updated')
    })
  })
})
