import type { CollectionConfig } from 'payload'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { orderField, seoFields, slugField } from './fields'
import { PROJECT_CATEGORIES } from './Projects'

export const SERVICE_ICONS = [
  'wordpress',
  'cart',
  'speed',
  'plug',
  'design',
  'shield',
  'graduation',
  'wrench',
  'app',
  'ai',
  'user',
  'code',
  'heart',
] as const

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'startingPrice', 'order'],
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'features',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        { name: 'startingPrice', type: 'text', admin: { description: 'e.g. "From $299"' } },
        { name: 'timeline', type: 'text', admin: { description: 'e.g. "5–10 days"' } },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Service page content',
      admin: { description: 'Full description shown on the single service page.' },
    },
    {
      name: 'deliverables',
      type: 'array',
      labels: { singular: 'Deliverable', plural: 'What you get' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      label: 'FAQ',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    seoFields,
    slugField(),
    {
      name: 'relatedCategory',
      type: 'select',
      label: 'Show projects from',
      options: PROJECT_CATEGORIES.map((c) => ({ label: c, value: c })),
      admin: { position: 'sidebar', description: 'Portfolio category shown on the service page.' },
    },
    {
      name: 'icon',
      type: 'select',
      defaultValue: 'wordpress',
      options: SERVICE_ICONS.map((i) => ({ label: i, value: i })),
      admin: { position: 'sidebar' },
    },
    orderField,
  ],
}
