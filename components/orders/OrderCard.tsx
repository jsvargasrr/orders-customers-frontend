'use client'

import { memo } from 'react'
import { Card } from '@/components/ui/Card'
import { Order } from '@/types'
import { format } from 'date-fns'

interface OrderCardProps {
  order: Order
}

export const OrderCard = memo(function OrderCard({ order }: OrderCardProps) {
  const statusColors = {
    delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    pending: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    confirmed: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    shipped: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  }

  return (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{order.product_name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Customer ID: {order.customer_id}
          </p>
          <div className="mt-2 flex gap-4 text-sm">
            <span>Quantity: {order.quantity}</span>
            <span>Price: ${order.price}</span>
            <span>Total: ${order.total_amount}</span>
          </div>
        </div>
        <div className="text-right">
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              statusColors[order.status as keyof typeof statusColors] || statusColors.pending
            }`}
          >
            {order.status}
          </span>
          <p className="text-xs text-gray-500 mt-2">
            {format(new Date(order.order_date), 'MMM dd, yyyy')}
          </p>
        </div>
      </div>
    </Card>
  )
})
