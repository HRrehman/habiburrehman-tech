import type { Access, GlobalConfig } from 'payload'

const signedIn: Access = ({ req }) => Boolean(req.user)

/**
 * SMTP + notification settings, editable from the dashboard (Settings → Email).
 * Admin-only: the SMTP password never reaches the public API.
 */
export const EmailSettings: GlobalConfig = {
  slug: 'email-settings',
  label: 'Email',
  admin: {
    group: 'Settings',
    description:
      'Where website form submissions are emailed, and the mailbox (SMTP) that sends them. Save, then use “Send test email”.',
  },
  access: { read: signedIn, update: signedIn },
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      defaultValue: true,
      label: 'Send email notifications',
      admin: { description: 'Off = submissions are only saved in the dashboard Inbox.' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Notifications',
          fields: [
            {
              name: 'recipients',
              type: 'array',
              label: 'Send new enquiries to',
              labels: { singular: 'Email', plural: 'Emails' },
              defaultValue: [{ email: 'habib@habiburrehman.tech' }, { email: 'habib.naveed519@gmail.com' }],
              fields: [{ name: 'email', type: 'email', required: true }],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'notifyMessages',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Contact & mentorship messages',
                },
                {
                  name: 'notifySubscribers',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'New subscribers & toolkit sign-ups',
                },
              ],
            },
            {
              name: 'autoReply',
              type: 'checkbox',
              defaultValue: true,
              label: 'Send a “thanks, I got your message” email to the visitor',
            },
          ],
        },
        {
          label: 'Sender (SMTP)',
          description:
            'Hostinger mailbox: host smtp.hostinger.com, port 465, SSL on, username = full email address, password = that mailbox’s password.',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'fromName', type: 'text', defaultValue: 'Habib ur Rehman', label: 'From name' },
                {
                  name: 'fromEmail',
                  type: 'email',
                  defaultValue: 'habib@habiburrehman.tech',
                  label: 'From email',
                  admin: { description: 'Must be the SMTP mailbox (or an alias of it).' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'host', type: 'text', defaultValue: 'smtp.hostinger.com', label: 'SMTP host' },
                { name: 'port', type: 'number', defaultValue: 465, label: 'Port' },
                {
                  name: 'secure',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'SSL (port 465)',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'username', type: 'text', defaultValue: 'habib@habiburrehman.tech', label: 'Username' },
                {
                  name: 'password',
                  type: 'text',
                  label: 'Password',
                  admin: { components: { Field: '/components/admin/EmailTools#PasswordField' } },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'testTools',
      type: 'ui',
      admin: { components: { Field: '/components/admin/EmailTools#SendTestEmail' } },
    },
  ],
}
