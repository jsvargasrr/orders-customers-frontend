import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Orders Management System</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/orders"
            className="p-6 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">View Orders</h2>
            <p className="text-gray-600 dark:text-gray-400">
              View and filter orders by customer
            </p>
          </Link>

          <Link
            href="/orders/new"
            className="p-6 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">Create Order</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Create a new order
            </p>
          </Link>
        </div>
      </div>
    </main>
  )
}
