import { HubClient, type HubData } from '@/components/HubClient'
import data from '@/content/hub.json'

export const dynamic = 'force-static'

export default function ContentHubPage() {
  return <HubClient data={data as HubData} />
}
