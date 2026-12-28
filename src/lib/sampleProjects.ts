/**
 * Sample case studies (from the first seed). They stay on the website but are kept out of Google:
 * noindex on the page and left out of the sitemap. When one is replaced by a real project, delete its slug here.
 */
const SAMPLE_PROJECTS = new Set([
  'brewly-coffee-co',
  'learnify-academy',
  'nordic-build-group',
  'glow-skincare',
  'fittrack-pro',
  'urban-nest-realty',
  'launchpad-saas',
  'heritage-rugs',
  'medicare-clinic',
  'taste-of-lahore',
])

export const isSampleProject = (slug?: string | null) => !!slug && SAMPLE_PROJECTS.has(slug)
