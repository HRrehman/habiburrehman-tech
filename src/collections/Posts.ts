import type { CollectionConfig, Where } from 'payload'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { seoFields, slugField } from './fields'

export const POST_CATEGORIES = [
  'WordPress',
  'WooCommerce',
  'Performance',
  'Freelancing',
  'Design',
  'Dil Ki Baat',
  'Web Apps',
  'AI & Automation',
] as const

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Blog Posts' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    preview: (doc) => `/blog/${doc.slug}`,
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) =>
      req.user
        ? true
        : ({ and: [{ _status: { equals: 'published' } }, { publishedAt: { less_than_equal: new Date().toISOString() } }] } as Where),
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'excerpt', type: 'textarea', required: true, maxLength: 260 },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', required: true },
    slugField(),
    {
      name: 'category',
      type: 'select',
      options: POST_CATEGORIES.map((c) => ({ label: c, value: c })),
      defaultValue: 'WordPress',
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Pick a future date to schedule: the post goes live by itself then.',
      },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) =>
            value ?? (siblingData._status === 'published' ? new Date().toISOString() : value),
        ],
      },
    },
    {
      name: 'readTime',
      type: 'number',
      admin: { position: 'sidebar', description: 'Minutes (optional).' },
    },
    { name: 'featured', type: 'checkbox', admin: { position: 'sidebar' } },
    seoFields,
  ],
}
