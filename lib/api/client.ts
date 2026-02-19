import axios, { AxiosInstance, AxiosError } from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
const CUSTOMER_API_URL = process.env.NEXT_PUBLIC_CUSTOMER_API_URL || 'http://localhost:3001'

class ApiClient {
  private orderClient: AxiosInstance
  private customerClient: AxiosInstance

  constructor() {
    this.orderClient = axios.create({
      baseURL: `${API_URL}/api/v1`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    })

    this.customerClient = axios.create({
      baseURL: `${CUSTOMER_API_URL}/api/v1`,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor for auth token
    if (this.orderClient && this.orderClient.interceptors) {
      this.orderClient.interceptors.request.use(
        (config) => {
          const token = this.getToken()
          if (token) {
            config.headers.Authorization = `Bearer ${token}`
          }
          return config
        },
        (error) => Promise.reject(error)
      )

      // Response interceptor for error handling
      this.orderClient.interceptors.response.use(
        (response) => response,
        (error: AxiosError) => {
          if (error.response?.status === 401) {
            // Handle unauthorized
            this.clearToken()
            if (typeof window !== 'undefined') {
              window.location.href = '/login'
            }
          }
          return Promise.reject(error)
        }
      )
    }

    if (this.customerClient && this.customerClient.interceptors) {
      this.customerClient.interceptors.response.use(
        (response) => response,
        (error: AxiosError) => {
          return Promise.reject(error)
        }
      )
    }
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('auth_token')
  }

  private clearToken(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem('auth_token')
  }

  // Order endpoints
  get orders() {
    return {
      list: (params?: { customer_id?: string; page?: number; per_page?: number }) =>
        this.orderClient.get('/orders', { params }),
      create: (data: CreateOrderData) =>
        this.orderClient.post('/orders', { order: data }),
      get: (id: string) =>
        this.orderClient.get(`/orders/${id}`),
    }
  }

  // Customer endpoints
  get customers() {
    return {
      get: (id: string) =>
        this.customerClient.get(`/customers/${id}`),
    }
  }

  // Auth endpoints
  get auth() {
    return {
      login: (apiKey: string) =>
        this.orderClient.post('/auth/login', { api_key: apiKey }),
    }
  }
}

export const apiClient = new ApiClient()

export interface CreateOrderData {
  customer_id: string
  product_name: string
  quantity: number
  price: number
  status?: string
}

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
