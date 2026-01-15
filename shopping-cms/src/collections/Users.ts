import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    { name: 'first_name', type: 'text' },
    { name: 'last_name', type: 'text' },
    { name: 'role', type: 'select', options: ['admin', 'customer'] },
  ],
}
