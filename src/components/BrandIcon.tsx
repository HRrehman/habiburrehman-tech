import * as simpleIcons from 'simple-icons'
import type { SVGProps } from 'react'

type SimpleIcon = { path: string; title: string }

// Simple Icons dropped LinkedIn for trademark reasons, so we ship our own.
const extra: Record<string, string> = {
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
}

const lookup = (slug: string): string | null => {
  const key = slug.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (extra[key]) return extra[key]
  const icon = (simpleIcons as unknown as Record<string, SimpleIcon>)[`si${key.charAt(0).toUpperCase()}${key.slice(1)}`]
  return icon?.path ?? null
}

/** Brand logo by Simple Icons slug. Falls back to the first letters of `label`. */
export function BrandIcon({
  slug,
  label,
  ...props
}: { slug?: string | null; label?: string } & SVGProps<SVGSVGElement>) {
  const path = slug ? lookup(slug) : null
  if (!path) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="currentColor"
          fontFamily="Chillax, sans-serif"
        >
          {(label ?? '?').slice(0, 2).toUpperCase()}
        </text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={path} />
    </svg>
  )
}
