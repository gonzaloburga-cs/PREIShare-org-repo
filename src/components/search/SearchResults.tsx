// One search hit per row. Save goes through SavePropertyButton.
import { SavePropertyButton } from '../listings/SavePropertyButton'

type SearchHit = {
  id: string
  title: string
  description: string
  similarity: number
}

const SNIPPET_LENGTH = 160

function snippet(description: string): string {
  const text = description.trim()
  if (text.length <= SNIPPET_LENGTH) return text
  return `${text.slice(0, SNIPPET_LENGTH)}…`
}

export function SearchResults({ results }: { results: SearchHit[] }) {
  return (
    <ul className="mt-6 list-none space-y-4 p-0">
      {results.map((hit) => (
        <li key={hit.id}>
          <strong className="text-[var(--sea-ink)]">{hit.title}</strong>
          <div className="mt-1 text-[var(--sea-ink-soft)]">
            {snippet(typeof hit.description === 'string' ? hit.description : '')}
          </div>
          <div className="mt-1 text-sm text-[var(--sea-ink)]">
            Similarity:{' '}
            {typeof hit.similarity === 'number' ? hit.similarity.toFixed(3) : '—'}
          </div>
          <SavePropertyButton propertyId={hit.id} initiallySaved={false} />
        </li>
      ))}
    </ul>
  )
}
