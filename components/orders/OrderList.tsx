'use client'

import { memo, useMemo } from 'react'
import { OrderCard } from './OrderCard'
import { Order } from '@/types'

interface OrderListProps {
  orders: Order[]
  isLoading?: boolean
}

export const OrderList = memo(function OrderList({ orders, isLoading }: OrderListProps) {
  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => 
      new Date(b.order_date).getTime() - new Date(a.order_date).getTime()
    )
  }, [orders])

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        ))}
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">No orders found</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {sortedOrders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  )
})
