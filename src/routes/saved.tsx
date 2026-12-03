// Private shortlist. Session check matches the dashboard. Owner comes from listSavedProperties.
import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { getSponsor } from '../lib/auth/auth.functions'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedPropertyRow } from '../types/saved-property'

type SavedPageData = {
  saved: SavedPropertyRow[]
}

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const user = await getSponsor()
    if (!user) {
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error(result.error)
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main>
      <h1>Saved properties</h1>
      {saved.length === 0 ? (
        <section>
          <p>You have not saved any properties yet.</p>
          <Link to="/search">Search properties</Link>
        </section>
      ) : (
        <ul>
          {saved.map((item) => (
            <li key={item.id}>
              <p>Property {item.property_id}</p>
              <MoreLikeThis saved={item.property_id} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

function SavedError() {
  return (
    <main>
      <h1>Saved properties</h1>
      <p>We could not load your shortlist. Please try again.</p>
    </main>
  )
}
