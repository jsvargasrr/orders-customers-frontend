export const locales = ['es', 'en'] as const
export type Locale = typeof locales[number]

export const defaultLocale: Locale = 'es'

export const translations = {
  es: {
    orders: {
      title: 'Pedidos',
      create: 'Crear Pedido',
      list: 'Lista de Pedidos',
      customerId: 'ID del Cliente',
      productName: 'Nombre del Producto',
      quantity: 'Cantidad',
      price: 'Precio',
      status: 'Estado',
      total: 'Total',
      filter: 'Filtrar',
      clear: 'Limpiar',
      loading: 'Cargando pedidos...',
      noOrders: 'No se encontraron pedidos',
      createSuccess: 'Pedido creado exitosamente',
      createError: 'Error al crear el pedido',
    },
    common: {
      submit: 'Enviar',
      cancel: 'Cancelar',
      save: 'Guardar',
      delete: 'Eliminar',
      edit: 'Editar',
      back: 'Volver',
      next: 'Siguiente',
      previous: 'Anterior',
    },
  },
  en: {
    orders: {
      title: 'Orders',
      create: 'Create Order',
      list: 'Order List',
      customerId: 'Customer ID',
      productName: 'Product Name',
      quantity: 'Quantity',
      price: 'Price',
      status: 'Status',
      total: 'Total',
      filter: 'Filter',
      clear: 'Clear',
      loading: 'Loading orders...',
      noOrders: 'No orders found',
      createSuccess: 'Order created successfully',
      createError: 'Error creating order',
    },
    common: {
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
    },
  },
} as const

export function getTranslation(locale: Locale, key: string): string {
  const keys = key.split('.')
  let value: unknown = translations[locale]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}
