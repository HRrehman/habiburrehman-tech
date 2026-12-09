import type { CollectionConfig } from 'payload'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { orderField } from './fields'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'role', 'rating'] },
  access: { read: () => true },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', admin: { description: 'e.g. "Founder, Brewly, USA"' } },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    {
      type: 'collapsible',
      label: 'Video review (optional)',
      admin: { initCollapsed: false },
      fields: [
        {
          name: 'videoFile',
          type: 'upload',
          relationTo: 'media',
          label: 'Video file (MP4)',
          filterOptions: { mimeType: { contains: 'video' } },
          admin: { description: 'Upload the client’s MP4. Under ~50 MB is best (compress long videos first).' },
        },
        {
          name: 'videoUrl',
          type: 'text',
          label: 'or YouTube / Vimeo link',
          admin: { description: 'Used when no file is uploaded. YouTube Shorts links work too.' },
        },
        {
          name: 'poster',
          type: 'upload',
          relationTo: 'media',
          label: 'Cover image',
          filterOptions: { mimeType: { contains: 'image' } },
          admin: { description: 'Optional thumbnail. YouTube links get one automatically.' },
        },
      ],
    },
    orderField,
  ],
}
