import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase env vars missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env',
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Insert a score into the leaderboard.
 * @returns {Promise<object|null>} the inserted row, or null on failure.
 */
export async function submitScore(playerName, missionId, score, completionTime) {
  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .insert({
        player_name: playerName,
        mission_id: missionId,
        score,
        completion_time: completionTime,
      })
      .select()
      .single()

    if (error) {
      console.error('submitScore failed:', error.message)
      return null
    }
    return data
  } catch (err) {
    console.error('submitScore threw:', err)
    return null
  }
}

/**
 * Fetch the top 10 scores for a mission, highest score first.
 * @returns {Promise<object[]|null>} array of rows, or null on failure.
 */
export async function getLeaderboard(missionId) {
  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('id, player_name, mission_id, score, completion_time, created_at')
      .eq('mission_id', missionId)
      .order('score', { ascending: false })
      .limit(10)

    if (error) {
      console.error('getLeaderboard failed:', error.message)
      return null
    }
    return data
  } catch (err) {
    console.error('getLeaderboard threw:', err)
    return null
  }
}
