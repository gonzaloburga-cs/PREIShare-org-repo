// Similar listings for one saved property. Ranking stays in searchPropertiesByText.
import { createServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import type { SavedProperty } from '../../types/saved-property'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

const findSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SimilarListing[]> => {
    const query = typeof data === 'string' ? data.trim() : ''
    if (!query) return []
    const { searchPropertiesByText } = await import('../../lib/property-search')
    const matches = await searchPropertiesByText(query, MAX_SIMILAR + 1)
    return matches.map((row) => ({ id: row.id, title: row.title }))
  })

function listingQuery(saved: SavedProperty): string {
  return [saved.listing.title, saved.listing.description, saved.listing.location]
    .filter((part): part is string => typeof part === 'string' && part.trim().length > 0)
    .join(' ')
    .trim()
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const query = listingQuery(saved)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      try {
        const matches = await findSimilarListings({ data: query })
        const others = matches
          .filter((row) => row.id !== propertyId)
          .slice(0, MAX_SIMILAR)
        if (!ignore) {
          setItems(others)
          setStatus('ready')
        }
      } catch {
        if (!ignore) {
          setStatus('error')
        }
      }
    }

    loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, query])

  if (status === 'loading') {
    return <p>Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p>Similar listings could not be loaded. Try again later.</p>
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  )
}

export default MoreLikeThis
