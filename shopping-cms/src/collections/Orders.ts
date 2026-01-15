import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  fields: [
    { name: 'order_number', type: 'text' },
    { name: 'customer_id', type: 'number' },
    { name: 'total', type: 'number' },
    { name: 'status', type: 'text' },
  ],
}
