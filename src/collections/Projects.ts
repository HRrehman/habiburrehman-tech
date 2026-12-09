import type { CollectionConfig } from 'payload'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { orderField, seoFields, slugField } from './fields'

export const PROJECT_CATEGORIES = [
  'WordPress',
  'WooCommerce',
  'LMS',
  'Landing Page',
  'Custom Plugin',
  'Redesign',
  'Shopify',
  'Web App',
  'AI Automation',
] as const

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Portfolio' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'client', 'featured'],
    preview: (doc) => `/portfolio/${doc.slug}`,
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'client', type: 'text' },
        { name: 'industry', type: 'text' },
        { name: 'year', type: 'text' },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Screenshot of the site. If empty, a branded card is generated automatically.',
      },
    },
    { name: 'liveUrl', type: 'text', label: 'Live URL' },
    {
      name: 'stack',
      type: 'array',
      labels: { singular: 'Tool', plural: 'Tech stack' },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'results',
      type: 'array',
      labels: { singular: 'Result', plural: 'Results' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'content', type: 'richText', label: 'Case study' },
    slugField(),
    {
      name: 'category',
      type: 'select',
      options: PROJECT_CATEGORIES.map((c) => ({ label: c, value: c })),
      defaultValue: 'WordPress',
      admin: { position: 'sidebar' },
    },
    {
      name: 'tone',
      type: 'select',
      defaultValue: 'forest',
      admin: { position: 'sidebar', description: 'Card colour when there is no cover image.' },
      options: [
        { label: 'Forest', value: 'forest' },
        { label: 'Orange', value: 'orange' },
        { label: 'Sage', value: 'sage' },
        { label: 'Cream', value: 'cream' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      admin: { position: 'sidebar', description: 'Show on homepage' },
    },
    orderField,
    seoFields,
  ],
}
