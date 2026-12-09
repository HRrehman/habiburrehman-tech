import type { CollectionConfig } from 'payload'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { orderField } from './fields'

export const TOOL_CATEGORIES = [
  'Core',
  'Builders',
  'eCommerce',
  'Performance',
  'Design',
  'Workflow',
  'AI & Automation',
] as const

export const Tools: CollectionConfig = {
  slug: 'tools',
  labels: { singular: 'Tool', plural: 'Tools & Plugins' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'category', 'showInMarquee'],
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'icon',
      type: 'text',
      admin: {
        description:
          'Simple Icons slug (simpleicons.org), e.g. "wordpress", "woocommerce", "elementor". Leave empty to show initials.',
      },
    },
    { name: 'description', type: 'textarea' },
    { name: 'url', type: 'text' },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'Core',
      options: TOOL_CATEGORIES.map((c) => ({ label: c, value: c })),
      admin: { position: 'sidebar' },
    },
    {
      name: 'showInMarquee',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Show in the homepage logo strip' },
    },
    orderField,
  ],
}
