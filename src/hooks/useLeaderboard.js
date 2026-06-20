import { useCallback, useEffect, useState } from 'react'
import { getLeaderboard, submitScore } from '../systems/supabase.js'

/**
 * Loads the top-10 leaderboard for a mission and exposes a submit helper.
 *
 * @param {number} missionId - mission to load scores for.
 * @returns {{
 *   entries: object[],
 *   loading: boolean,
 *   error: boolean,
 *   submitting: boolean,
 *   submit: (playerName: string, score: number, completionTime: number) => Promise<boolean>,
 *   refresh: () => Promise<void>,
 * }}
 */
export function useLeaderboard(missionId) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(false)
    const data = await getLeaderboard(missionId)
    if (data === null) {
      setError(true)
      setEntries([])
    } else {
      setEntries(data)
    }
    setLoading(false)
  }, [missionId])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    getLeaderboard(missionId).then((data) => {
      if (!active) return
      if (data === null) {
        setError(true)
        setEntries([])
      } else {
        setEntries(data)
      }
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [missionId])

  const submit = useCallback(
    async (playerName, score, completionTime) => {
      setSubmitting(true)
      const row = await submitScore(playerName, missionId, score, completionTime)
      setSubmitting(false)
      if (row === null) return false
      await refresh()
      return true
    },
    [missionId, refresh],
  )

  return { entries, loading, error, submitting, submit, refresh }
}
