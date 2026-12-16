import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

export async function syncProgressToSupabase(playerId: string, payload: {
  display_name: string
  xp: number
  hearts: number
  streak_days: number
  seeds: number
  fruits: number
  tree_growth_stage: number
}) {
  if (!supabase) return { synced: false }
  try {
    const { error } = await supabase.from('students').upsert(
      {
        id: playerId,
        display_name: payload.display_name,
        xp: payload.xp,
        hearts: payload.hearts,
        streak_days: payload.streak_days,
        seeds: payload.seeds,
        fruits: payload.fruits,
        tree_growth_stage: payload.tree_growth_stage,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    return { synced: !error, error }
  } catch {
    return { synced: false }
  }
}
