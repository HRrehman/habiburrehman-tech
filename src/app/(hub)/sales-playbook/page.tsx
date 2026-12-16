import type { Metadata } from 'next'
import { SalesPlaybook } from '@/components/SalesPlaybook'
import './sales.css'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Sales Navigator Playbook · hur.',
  robots: { index: false, follow: false },
}

export default function SalesPlaybookPage() {
  return <SalesPlaybook />
}
