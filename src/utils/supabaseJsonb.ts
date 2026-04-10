import type { SupabaseClient } from '@supabase/supabase-js'

function asObject(value: unknown): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value as Record<string, unknown>
  return {}
}

export async function mergeJsonbField(input: {
  client: SupabaseClient
  readTable: string
  writeTable?: string
  match: Record<string, unknown>
  field: string
  patch: Record<string, unknown>
  update?: Record<string, unknown>
}) {
  const { data, error } = await input.client.from(input.readTable).select(input.field).match(input.match).single()
  if (error) throw error

  const existing = asObject((data as any)?.[input.field])
  const merged = { ...existing, ...input.patch }
  const payload = { ...(input.update ?? {}), [input.field]: merged } as Record<string, unknown>

  const { error: updateError } = await input.client.from(input.writeTable ?? input.readTable).update(payload).match(input.match)
  if (updateError) throw updateError

  return merged
}

