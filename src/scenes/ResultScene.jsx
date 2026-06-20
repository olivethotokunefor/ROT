import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore.js'
import { useLeaderboard } from '../hooks/useLeaderboard.js'

export default function ResultScene() {
  const navigate = useNavigate()

  const currentMission = useGameStore((s) => s.currentMission)
  const missionScore = useGameStore((s) => s.missionScore)
  const missionStartTime = useGameStore((s) => s.missionStartTime)
  const isVictory = useGameStore((s) => s.isVictory)

  // Seconds elapsed, frozen once on mount.
  const completionTime = useMemo(
    () => Math.max(0, Math.round((Date.now() - missionStartTime) / 1000)),
    [missionStartTime],
  )

  const { entries, loading, error, submitting, submit } =
    useLeaderboard(currentMission)

  const [playerName, setPlayerName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!playerName.trim() || submitting) return
    setSubmitError(false)
    const ok = await submit(playerName.trim(), missionScore, completionTime)
    if (ok) setSubmitted(true)
    else setSubmitError(true)
  }

  return (
    <div style={{ padding: 32, maxWidth: 480 }}>
      <h1>{isVictory ? 'Victory!' : 'Mission Over'}</h1>
      <p>
        Mission {currentMission} — score <strong>{missionScore}</strong> in{' '}
        <strong>{completionTime}s</strong>
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} style={{ margin: '16px 0' }}>
          <input
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Your name"
            maxLength={32}
            aria-label="Player name"
          />{' '}
          <button type="submit" disabled={submitting || !playerName.trim()}>
            {submitting ? 'Submitting…' : 'Submit score'}
          </button>
          {submitError && (
            <p style={{ color: 'tomato' }}>Could not submit score. Try again.</p>
          )}
        </form>
      ) : (
        <p style={{ color: 'lightgreen' }}>Score submitted!</p>
      )}

      <h2>Top 10</h2>
      {loading && <p>Loading leaderboard…</p>}
      {error && <p style={{ color: 'tomato' }}>Could not load leaderboard.</p>}
      {!loading && !error && entries.length === 0 && (
        <p>No scores yet — be the first!</p>
      )}
      {!loading && !error && entries.length > 0 && (
        <ol>
          {entries.map((row) => (
            <li key={row.id}>
              {row.player_name} — {row.score} ({row.completion_time}s)
            </li>
          ))}
        </ol>
      )}

      <button onClick={() => navigate('/')} style={{ marginTop: 24 }}>
        Back to menu
      </button>
    </div>
  )
}
