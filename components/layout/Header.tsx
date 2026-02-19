import Link from 'next/link'

export function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Orders System
          </Link>
          <div className="flex gap-6">
            <Link
              href="/orders"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              Orders
            </Link>
            <Link
              href="/orders/new"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              New Order
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
