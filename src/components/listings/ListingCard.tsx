// Presentational listing summary. Props in, no fetch, no env access.
import { SavePropertyButton } from './SavePropertyButton'

export type ListingCardProps = {
  listing: {
    id: string
    title: string
    city: string
    price: number
    status: string
  }
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article
      aria-label={listing.title}
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">{listing.title}</h2>
      <p className="mt-1 text-sm text-slate-700">{listing.city}</p>
      <p className="mt-1 text-sm text-slate-700">Price: {formatPrice(listing.price)}</p>
      <p className="mt-1 text-sm text-slate-600">Status: {listing.status}</p>
      <SavePropertyButton propertyId={listing.id} initiallySaved={false} />
    </article>
  )
}
