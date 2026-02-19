export interface Order {
  id: string
  customer_id: string
  product_name: string
  quantity: number
  price: string
  total_amount: string
  status: string
  order_date: string
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  customer_id: string
  customer_name: string
  email: string
  phone?: string
  address: string
  orders_count: number
  created_at: string
}

export interface PaginationMeta {
  current_page: number
  per_page: number
  total_pages: number
  total_count: number
  has_next_page: boolean
  has_prev_page: boolean
}

export interface OrdersResponse {
  orders: Order[]
  pagination: PaginationMeta
}
