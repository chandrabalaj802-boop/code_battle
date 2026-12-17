import { useEffect, useState } from 'react'
import SiteHeader from './SiteHeader'
import { supabase } from './supabase'

function errorText(error) {
  if (error instanceof Error) return error.message
  if (error && typeof error.message === 'string') return error.message
  return 'An unexpected Supabase error occurred.'
}

function Leaderboard({ onHome }) {
  const [rows, setRows] = useState([])
  const [isLoading, setIsLoading] = useState(Boolean(supabase))
  const [errorMessage, setErrorMessage] = useState(
    supabase ? '' : 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
  )

  useEffect(() => {
    if (!supabase) return undefined

    let isMounted = true

    async function loadLeaderboard() {
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        if (!sessionData.session) throw new Error('Anonymous sign-in is not ready yet.')

        const { data, error } = await supabase.rpc('get_leaderboard')
        if (error) throw error
        if (!Array.isArray(data)) throw new Error('Supabase returned an invalid leaderboard.')

        if (isMounted) {
          setRows(data)
          setErrorMessage('')
        }
      } catch (error) {
        if (isMounted) setErrorMessage(`Could not load the leaderboard: ${errorText(error)}`)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    void loadLeaderboard()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="leaderboard-page">
      <SiteHeader activePage="leaderboard" onHome={onHome} />
      <section className="leaderboard-panel">
        <p className="eyebrow"><span className="eyebrow-line" /> TOP CODERS</p>
        <h1>LEADERBOARD</h1>
        <p className="leaderboard-intro">Total wins across completed battles.</p>

        {isLoading && <p className="leaderboard-message" role="status">LOADING SCORES...</p>}
        {!isLoading && errorMessage && (
          <p className="leaderboard-message error" role="alert">{errorMessage}</p>
        )}
        {!isLoading && !errorMessage && rows.length === 0 && (
          <p className="leaderboard-message" role="status">No wins yet. Be the first to claim one.</p>
        )}
        {!isLoading && !errorMessage && rows.length > 0 && (
          <>
            <div className="leaderboard-columns" aria-hidden="true">
              <span>RANK</span>
              <span>PLAYER</span>
              <span>TOTAL WINS</span>
            </div>
            <ol className="leaderboard-list">
              {rows.map((row, index) => (
                <li className="leaderboard-row" key={`${row.player_name}-${index}`}>
                  <span className="leaderboard-rank">{String(index + 1).padStart(2, '0')}</span>
                  <span className="leaderboard-name">{row.player_name}</span>
                  <span className="leaderboard-wins">{row.total_wins}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </main>
  )
}

export default Leaderboard
