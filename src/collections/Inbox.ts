import type { Access, CollectionConfig } from 'payload'

const signedIn: Access = ({ req }) => Boolean(req.user)

// Submissions from the public site. The forms save through server actions (overrideAccess) after their
// spam checks, so the public API stays closed: only signed-in admins can create, read or edit here.
const inboxAccess = { create: signedIn, read: signedIn, update: signedIn, delete: signedIn }

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Subscriber', plural: 'Subscribers' },
  admin: { useAsTitle: 'email', group: 'Inbox', defaultColumns: ['email', 'source', 'createdAt'] },
  access: inboxAccess,
  fields: [
    { name: 'email', type: 'email', required: true, unique: true },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'newsletter',
      options: [
        { label: 'Hero form', value: 'hero' },
        { label: 'Dil Ki Baat newsletter', value: 'newsletter' },
        { label: 'WordPress Toolkit', value: 'toolkit' },
      ],
    },
  ],
}

export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: { singular: 'Message', plural: 'Messages' },
  admin: {
    useAsTitle: 'name',
    group: 'Inbox',
    defaultColumns: ['name', 'email', 'type', 'status', 'createdAt'],
  },
  access: inboxAccess,
  defaultSort: '-createdAt',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          defaultValue: 'project',
          options: [
            { label: 'New project', value: 'project' },
            { label: 'Mentorship call', value: 'mentorship' },
            { label: 'Other', value: 'other' },
          ],
        },
        { name: 'budget', type: 'text' },
        { name: 'service', type: 'text' },
      ],
    },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Replied', value: 'replied' },
        { label: 'Closed', value: 'closed' },
      ],
    },
  ],
}
