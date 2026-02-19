'use client'

import { useState } from 'react'
import { useOrders } from '@/lib/hooks/useOrders'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { OrderList } from '@/components/orders/OrderList'
import Link from 'next/link'

export default function OrdersPage() {
  const [customerId, setCustomerId] = useState('')
  const [page, setPage] = useState(1)
  const debouncedCustomerId = useDebounce(customerId, 500)

  const { data, isLoading, error } = useOrders({
    customer_id: debouncedCustomerId || undefined,
    page,
    per_page: 20,
  })

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
  }

  const handleClearFilter = () => {
    setCustomerId('')
    setPage(1)
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Orders</h1>
          <Link href="/orders/new">
            <Button>Create New Order</Button>
          </Link>
        </div>

        <Card className="mb-6">
          <form onSubmit={handleFilter} className="flex gap-4">
            <div className="flex-1">
              <Input
                label="Filter by Customer ID"
                placeholder="Enter customer ID"
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              />
            </div>
            <div className="flex items-end gap-2">
              <Button type="submit">Filter</Button>
              {customerId && (
                <Button type="button" variant="secondary" onClick={handleClearFilter}>
                  Clear
                </Button>
              )}
            </div>
          </form>
        </Card>

        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-gray-100"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading orders...</p>
          </div>
        )}

        {error && (
          <Card>
            <div className="text-red-600 dark:text-red-400">
              Error loading orders: {error instanceof Error ? error.message : 'Unknown error'}
            </div>
          </Card>
        )}

        {data && (
          <>
            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Showing {data.orders.length} of {data.pagination.total_count} orders
            </div>

            {data.orders.length === 0 ? (
              <Card>
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">No orders found</p>
                  {debouncedCustomerId && (
                    <p className="mt-2 text-sm text-gray-500">
                      Try a different customer ID or{' '}
                      <button
                        onClick={handleClearFilter}
                        className="text-blue-600 hover:underline"
                      >
                        clear the filter
                      </button>
                    </p>
                  )}
                </div>
              </Card>
            ) : (
              <OrderList orders={data.orders} />
            )}

            {data.pagination.total_pages > 1 && (
              <div className="mt-6 flex justify-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="flex items-center px-4">
                  Page {data.pagination.current_page} of {data.pagination.total_pages}
                </span>
                <Button
                  variant="secondary"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!data.pagination.has_next_page}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
