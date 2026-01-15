import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'stock',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'category', // category_id `_id` will be appended by payload_cms
      type: 'relationship',
      relationTo: 'categories', // Ensure this matches Categories.slug exactly
      hasMany: false,
    },
    {
      name: 'media', // media_id `_id` will be appended by payload_cms
      type: 'relationship',
      relationTo: 'media',
      hasMany: false,
    },
  ],
}