'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateOrder } from '@/lib/hooks/useOrders'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const orderSchema = z.object({
  customer_id: z.string().min(1, 'Customer ID is required'),
  product_name: z.string().min(1, 'Product name is required').max(255),
  quantity: z.number().int().positive('Quantity must be a positive integer'),
  price: z.number().positive('Price must be positive'),
  status: z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']).default('pending'),
})

type OrderFormData = z.infer<typeof orderSchema>

export default function NewOrderPage() {
  const router = useRouter()
  const createOrder = useCreateOrder()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      status: 'pending',
    },
  })

  const quantity = watch('quantity', 1)
  const price = watch('price', 0)
  const totalAmount = quantity * price

  const onSubmit = async (data: OrderFormData) => {
    try {
      await createOrder.mutateAsync(data)
      router.push('/orders?success=true')
    } catch (error) {
      console.error('Error creating order:', error)
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link href="/orders" className="text-blue-600 hover:underline mb-4 inline-block">
            ← Back to Orders
          </Link>
          <h1 className="text-4xl font-bold">Create New Order</h1>
        </div>

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Customer ID"
              placeholder="Enter customer ID"
              {...register('customer_id')}
              error={errors.customer_id?.message}
            />

            <Input
              label="Product Name"
              placeholder="Enter product name"
              {...register('product_name')}
              error={errors.product_name?.message}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Quantity"
                type="number"
                placeholder="1"
                {...register('quantity', { valueAsNumber: true })}
                error={errors.quantity?.message}
              />

              <Input
                label="Price"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register('price', { valueAsNumber: true })}
                error={errors.price?.message}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                {...register('status')}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
              )}
            </div>

            {totalAmount > 0 && (
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-md">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            )}

            {createOrder.isError && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                <p className="text-red-600 dark:text-red-400">
                  Error: {createOrder.error instanceof Error ? createOrder.error.message : 'Failed to create order'}
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                type="submit"
                isLoading={createOrder.isPending}
                disabled={createOrder.isPending}
                className="flex-1"
              >
                Create Order
              </Button>
              <Link href="/orders">
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </main>
  )
}
