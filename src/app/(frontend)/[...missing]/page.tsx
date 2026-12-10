import { notFound } from 'next/navigation'

/** Any URL that matches no page shows the branded 404 (inside the site layout) instead of Next's plain one. */
export default function Missing() {
  notFound()
}
