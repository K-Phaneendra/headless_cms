import type { CollectionConfig } from 'payload'

export const OrderItems: CollectionConfig = {
  slug: 'order_items',
  fields: [
    {
      name: 'order', // order_id `_id` will be appended by payload_cms
      type: 'relationship',
      relationTo: 'orders', // Ensure this matches Categories.slug exactly
      hasMany: false,
    },
    {
      name: 'product', // product_id `_id` will be appended by payload_cms
      type: 'relationship',
      relationTo: 'products', // Ensure this matches Categories.slug exactly
      hasMany: false,
    },
    { name: 'quantity', type: 'number' },
    { name: 'price_at_purchase', type: 'number' },
  ],
}
