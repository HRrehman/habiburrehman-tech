import type { Metadata } from 'next'
import { ConfirmForm } from '@/components/Forms'

export const metadata: Metadata = { title: 'Confirm your email', robots: { index: false, follow: false } }

// A button, not an automatic confirm: mail scanners open links on their own.
export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ t?: string | string[] }> }) {
  const { t } = await searchParams
  return (
    <section className="not-found on-dark">
      <div>
        <ConfirmForm token={typeof t === 'string' ? t : ''} />
      </div>
    </section>
  )
}
