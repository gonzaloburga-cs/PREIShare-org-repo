/**
 * Server-only shortlist reads and writes.
 * The browser may send a property id. It must never choose the user id.
 * Row checks use the signed-in session and the anon-key server client, so
 * saved_properties policies (user_id = auth.uid()) still apply.
 * Do not use the service-role client or the browser client here.
 */
import { createServerFn } from '@tanstack/react-start'
import type { SavedPropertyRow } from '../types/saved-property'

type SavedRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

type QueryResult<T> = {
  data: T
  error: { message: string } | null
}

type SavedInsert = {
  user_id: string
  property_id: string
}

type SavedBuilder = PromiseLike<QueryResult<SavedRow[] | null>> & {
  select(columns: string): SavedBuilder
  eq(column: string, value: string): SavedBuilder
  order(column: string, options: { ascending: boolean }): SavedBuilder
  maybeSingle(): PromiseLike<QueryResult<SavedRow | null>>
  single(): PromiseLike<QueryResult<SavedRow | null>>
  insert(values: SavedInsert): SavedBuilder
  delete(): SavedBuilder
}

const savedColumns = 'id, user_id, property_id, created_at'

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

function toSavedProperty(row: SavedRow): SavedPropertyRow {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
  }
}

export type ListSavedResult =
  | { ok: true; items: SavedPropertyRow[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedPropertyRow }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

type BrowserPropertyInput = {
  propertyId?: string
  userId?: string
  user_id?: string
}

async function openSession(): Promise<
  | {
      ok: true
      userId: string
      supabase: Awaited<ReturnType<typeof sessionClient>>
    }
  | { ok: false; error: string }
> {
  const { getSession } = await import('../lib/auth/session')
  const session = await getSession()
  if (!session?.user.id || !session.access_token) {
    return { ok: false, error: 'Sign in required.' }
  }
  const supabase = await sessionClient(session.access_token)
  return { ok: true, userId: session.user.id, supabase }
}

async function sessionClient(accessToken: string) {
  const { createServerSupabaseClient } = await import('../lib/supabase/server')
  return createServerSupabaseClient(accessToken)
}

function shortlistTable(
  supabase: Awaited<ReturnType<typeof sessionClient>>,
): SavedBuilder {
  return (
    supabase as unknown as { from(table: 'saved_properties'): SavedBuilder }
  ).from('saved_properties')
}

function propertyIdFromBrowser(
  input: BrowserPropertyInput | undefined,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input?.userId || input?.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId = typeof input?.propertyId === 'string' ? input.propertyId.trim() : ''
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await openSession()
    if (!session.ok) return session

    const { data, error } = await shortlistTable(session.supabase)
      .select(savedColumns)
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const rows = (data ?? []).filter((row) =>
      savedRowBelongsToUser(row.user_id, session.userId),
    )

    return {
      ok: true,
      items: rows.map((row) => toSavedProperty(row)),
    }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data as BrowserPropertyInput | undefined)
    if (!property.ok) return property

    const session = await openSession()
    if (!session.ok) return session

    const { data: existing, error: readError } = await shortlistTable(session.supabase)
      .select(savedColumns)
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing) }
    }

    const { data: inserted, error: insertError } = await shortlistTable(session.supabase)
      .insert({ user_id: session.userId, property_id: property.propertyId })
      .select(savedColumns)
      .single()

    if (insertError) {
      const { data: again } = await shortlistTable(session.supabase)
        .select(savedColumns)
        .eq('user_id', session.userId)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      if (again && savedRowBelongsToUser(again.user_id, session.userId)) {
        return { ok: true, saved: toSavedProperty(again) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted) }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data as BrowserPropertyInput | undefined)
    if (!property.ok) return property

    const session = await openSession()
    if (!session.ok) return session

    const { data: existing, error: readError } = await shortlistTable(session.supabase)
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { error: deleteError } = await shortlistTable(session.supabase)
      .delete()
      .eq('id', existing.id)
      .eq('user_id', session.userId)

    if (deleteError) return { ok: false, error: 'Could not remove this property.' }
    return { ok: true, removed: true }
  })
