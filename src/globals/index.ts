import type { Field, GlobalConfig } from 'payload'
import { revalidateGlobal } from '../hooks/revalidate'
import { SERVICE_ICONS } from '../collections/Services'

const HEADLINE_HELP =
  'Wrap the highlight word in *asterisks* (shown in orange/gold). Press Enter for a line break.'

const headline = (name: string, label?: string): Field => ({
  name,
  label,
  type: 'textarea',
  admin: { description: HEADLINE_HELP, rows: 2 },
})

const block = (name: string, label: string, fields: Field[]): Field => ({
  name,
  label,
  type: 'group',
  fields,
})

const common = { access: { read: () => true }, hooks: { afterChange: [revalidateGlobal] } }

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings' },
  ...common,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'siteTitle', type: 'text', defaultValue: 'Habib ur Rehman' },
            { name: 'tagline', type: 'text' },
            { name: 'metaDescription', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'email', type: 'email' },
                { name: 'whatsapp', type: 'text', admin: { description: 'Full number, e.g. +92300…' } },
                { name: 'location', type: 'text' },
              ],
            },
            {
              name: 'profilePhoto',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Your main photo: blog author box, mentorship page, home mentorship card and social share image.',
              },
            },
            {
              name: 'bookingUrl',
              type: 'text',
              admin: { description: 'Calendly / Cal.com link for mentorship calls. Empty = contact form.' },
            },
          ],
        },
        {
          label: 'Social',
          fields: [
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['linkedin', 'instagram', 'facebook', 'youtube', 'x', 'github', 'tiktok', 'whatsapp'].map(
                        (p) => ({ label: p, value: p }),
                      ),
                    },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Announcement bar',
          fields: [
            { name: 'announcementEnabled', type: 'checkbox', label: 'Show announcement bar' },
            { name: 'announcementText', type: 'text' },
            { name: 'announcementLink', type: 'text' },
          ],
        },
      ],
    },
  ],
}

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: { group: 'Pages' },
  ...common,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            headline('heroHeadline', 'Headline'),
            {
              name: 'heroRotatingWords',
              label: 'Rotating words',
              type: 'array',
              admin: { description: 'Shown in place of {rotate} in the headline, one after another.' },
              fields: [{ name: 'word', type: 'text', required: true }],
            },
            { name: 'heroSubheading', type: 'textarea', label: 'Sub-heading' },
            { name: 'heroProof', type: 'text', label: 'Social proof line' },
            {
              name: 'proofAvatars',
              label: 'Social proof photos',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              maxRows: 5,
              admin: {
                description: 'Small round photos shown before the social proof line (3 to 5 client/reader photos).',
              },
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { description: 'Big centre photo (optional, default photo is used).' } },
            {
              name: 'heroVideo',
              type: 'upload',
              relationTo: 'media',
              filterOptions: { mimeType: { contains: 'video' } },
              admin: {
                description:
                  'Optional silent clip that replaces the big centre photo. MP4, 6–15 seconds, square or 4:5, under 8 MB. It plays muted on a loop; the photo above is shown while it loads.',
              },
            },
            { name: 'heroPortrait', type: 'upload', relationTo: 'media', admin: { description: 'Small portrait tile (optional).' } },
          ],
        },
        {
          label: 'Tools strip',
          fields: [headline('toolsHeadline', 'Headline'), { name: 'toolsButton', type: 'text' }],
        },
        {
          label: 'Intro',
          fields: [
            { name: 'introTitle', type: 'text', defaultValue: 'I’m Habib' },
            { name: 'introRoles', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
            { name: 'introQuote', type: 'textarea' },
            { name: 'introImage', type: 'upload', relationTo: 'media' },
            {
              name: 'stats',
              type: 'array',
              maxRows: 3,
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
          ],
        },
        {
          label: 'Services',
          fields: [
            { name: 'servicesEyebrow', type: 'text' },
            headline('servicesHeadline', 'Headline'),
            { name: 'servicesBlurb', type: 'textarea' },
          ],
        },
        {
          label: 'Process',
          fields: [
            { name: 'processEyebrow', type: 'text' },
            headline('processHeadline', 'Headline'),
            {
              name: 'processSteps',
              type: 'array',
              maxRows: 6,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Work',
          fields: [
            headline('workHeadline', 'Headline'),
            { name: 'workProof', type: 'text', label: 'Proof line' },
            { name: 'workBlurb', type: 'textarea' },
          ],
        },
        {
          label: 'Offers',
          fields: [
            headline('testimonialsHeadline', 'Testimonials headline'),
            headline('videoReviewsHeadline', 'Video reviews headline'),
            block('toolkit', 'Toolkit card', [
              { name: 'eyebrow', type: 'text' },
              { name: 'title', type: 'text' },
              { name: 'description', type: 'textarea' },
            ]),
            block('mentorship', 'Mentorship card', [
              { name: 'eyebrow', type: 'text' },
              { name: 'title', type: 'text' },
              { name: 'description', type: 'textarea' },
            ]),
          ],
        },
        {
          label: 'Newsletter',
          fields: [
            { name: 'newsletterTitle', type: 'text' },
            { name: 'newsletterDescription', type: 'textarea' },
          ],
        },
      ],
    },
  ],
}

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About Page',
  admin: { group: 'Pages' },
  ...common,
  fields: [
    headline('headline', 'Hero headline'),
    {
      name: 'photo',
      label: 'Profile photo (round)',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Round photo above the story. Empty = Profile photo from Site Settings.' },
    },
    {
      name: 'gallery',
      label: 'Photo collage',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 4,
      admin: { description: '4 photos shown tilted in the "Life as a builder" section. Portrait (tall) photos look best.' },
    },
    { name: 'story', type: 'richText', label: 'My story' },
    headline('builderHeadline', '“Life as a builder” headline'),
    { name: 'builderLeft', type: 'textarea' },
    { name: 'builderRight', type: 'textarea' },
    {
      name: 'focus',
      label: 'What I focus on',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'icon', type: 'select', options: SERVICE_ICONS.map((i) => ({ label: i, value: i })) },
            { name: 'title', type: 'text', required: true },
          ],
        },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    {
      name: 'timeline',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'year', type: 'text', required: true },
            { name: 'title', type: 'text', required: true },
          ],
        },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
}

export const MentorshipPage: GlobalConfig = {
  slug: 'mentorship-page',
  label: 'Mentorship Page',
  admin: { group: 'Pages' },
  ...common,
  fields: [
    headline('headline', 'Hero headline'),
    { name: 'intro', type: 'textarea' },
    {
      name: 'plans',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'duration', type: 'text' },
            { name: 'price', type: 'text' },
          ],
        },
        { name: 'description', type: 'textarea' },
        { name: 'features', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
        { name: 'cta', type: 'text', label: 'Button label' },
        { name: 'highlighted', type: 'checkbox' },
      ],
    },
    {
      name: 'topics',
      label: 'What we can cover',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'text', type: 'text', required: true, label: 'Topic' },
            {
              name: 'icon',
              type: 'select',
              options: SERVICE_ICONS.map((i) => ({ label: i, value: i })),
              admin: { width: '30%' },
            },
          ],
        },
        { name: 'description', type: 'textarea', admin: { rows: 2 } },
      ],
    },
    {
      name: 'faq',
      label: 'FAQ',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}
