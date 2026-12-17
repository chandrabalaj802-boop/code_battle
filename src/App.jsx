import { useEffect, useState } from 'react'
import Battle from './Battle'
import Leaderboard from './Leaderboard'
import Result from './Result'
import SiteHeader from './SiteHeader'
import { supabase } from './supabase'
import { getQuestionsFor, levels, topics } from './questions'
import coderMascotUrl from './assets/coder-mascot.svg'
import './App.css'

const SEEN_QUESTIONS_KEY = 'seenQuestions'
const ACTIVE_ROOM_KEY = 'activeRoomId'

function readSeenQuestions() {
  const storedQuestions = window.localStorage.getItem(SEEN_QUESTIONS_KEY)
  if (!storedQuestions) return []

  const parsedQuestions = JSON.parse(storedQuestions)
  if (!Array.isArray(parsedQuestions) || parsedQuestions.some((id) => typeof id !== 'string')) {
    throw new Error('Saved question history is invalid. Clear the seenQuestions value and try again.')
  }
  return parsedQuestions
}

function storeSeenQuestions(questionIds) {
  window.localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(questionIds))
}

function markQuestionAsSeen(questionId) {
  const seenQuestions = readSeenQuestions()
  if (!seenQuestions.includes(questionId)) {
    storeSeenQuestions([...seenQuestions, questionId])
  }
}

function HomeScreen({
  actionError,
  authError,
  isAuthenticated,
  isAuthLoading,
  isBusy,
  onCreateRoom,
  onOpenLeaderboard,
  onJoinRoom,
}) {
  const [playerName, setPlayerName] = useState('')
  const [roomCode, setRoomCode] = useState('')
  const [topic, setTopic] = useState(topics[0])
  const [level, setLevel] = useState(levels[0])
  const message = actionError || authError
  const isDisabled = isBusy || isAuthLoading || !isAuthenticated

  function submitCreate(event) {
    event.preventDefault()
    onCreateRoom(playerName.trim(), topic, level)
  }

  function submitJoin(event) {
    event.preventDefault()
    onJoinRoom(roomCode.trim().toUpperCase(), playerName.trim())
  }

  return (
    <main className="home-page">
      <SiteHeader
        onLeaderboard={isAuthenticated && !isAuthLoading ? onOpenLeaderboard : null}
      />

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> TWO PLAYERS. ONE WINNER.</p>
          <div className="title-wrap">
            <h1>CODE <span className="hero-title-battle">BATTLE</span></h1>
          </div>
          <p className="hero-description">
            Think fast. Code clean. Beat your rival to the right answer.
          </p>
          <div className="arena-forms">
            <form className="create-form" onSubmit={submitCreate}>
              <div className="create-name-row">
                <label className="sr-only" htmlFor="player-name">Your name</label>
                <input
                  id="player-name"
                  maxLength={24}
                  onChange={(event) => setPlayerName(event.target.value)}
                  placeholder="ENTER YOUR NAME"
                  required
                  value={playerName}
                />
                <button className="primary-button" disabled={isDisabled} type="submit">
                  {isBusy ? 'CONNECTING...' : 'CREATE ARENA'}
                </button>
              </div>
              <div className="create-options">
                <label>
                  <span>TOPIC</span>
                  <select onChange={(event) => setTopic(event.target.value)} value={topic}>
                    {topics.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
                <label>
                  <span>LEVEL</span>
                  <select onChange={(event) => setLevel(event.target.value)} value={level}>
                    {levels.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
              </div>
            </form>
            <div className="join-divider"><span>OR JOIN A BATTLE</span></div>
            <form className="join-form" onSubmit={submitJoin}>
              <label className="sr-only" htmlFor="room-code">Room code</label>
              <input
                id="room-code"
                maxLength={6}
                onChange={(event) => setRoomCode(event.target.value.toUpperCase())}
                pattern="[A-Z0-9]{6}"
                placeholder="ROOM CODE"
                required
                value={roomCode}
              />
              <button className="secondary-button" disabled={isDisabled} type="submit">
                JOIN
              </button>
            </form>
            {isAuthLoading && (
              <p className="form-notice" role="status">CONNECTING TO SUPABASE...</p>
            )}
            {message && <p className="form-error" role="alert">{message}</p>}
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <div className="art-grid" />
          <img
            className="coder-illustration"
            src={coderMascotUrl}
            alt=""
          />
          <span className="art-index">CB / 001</span>
          <span className="art-caption">THE CODE IS YOURS</span>
        </div>
      </section>

      <footer className="feature-strip" aria-label="Game features">
        <div className="feature">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="11" cy="10" r="4" /><circle cx="22" cy="11" r="3" />
            <path d="M3 25c0-5 3-8 8-8s8 3 8 8v2H3v-2Zm16 3v-2c0-3-1-5-3-7 5-2 12 1 12 7v2h-9Z" />
          </svg>
          <span>1 VS 1</span>
        </div>
        <div className="feature">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3 27 9v14l-11 6-11-6V9l11-6Z" />
            <path d="m13 11-4 5 4 5m6-10 4 5-4 5" />
          </svg>
          <span>LIVE BATTLE</span>
        </div>
        <div className="feature">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M11 5h10l2 5 5 2v10l-5 2-2 4H11l-2-4-5-2V12l5-2 2-5Z" />
            <path d="m13 12-4 4 4 4m6-8 4 4-4 4" />
          </svg>
          <span>PYTHON</span>
        </div>
      </footer>
    </main>
  )
}

function LobbyScreen({ currentUserId, lobbyError, players, room }) {
  const isReady = room.status === 'ready'

  return (
    <main className="lobby-page">
      <SiteHeader showNavigation={false} />
      <section className="lobby-panel">
        <p className="eyebrow"><span className="eyebrow-line" /> LIVE ARENA</p>
        <h1>{isReady ? 'ARENA READY' : 'WAITING FOR YOUR RIVAL'}</h1>
        <p className="lobby-intro">
          {isReady
            ? 'Both players are in. Your shared Python challenge is ready.'
            : 'Share your room code with one friend to fill the second seat.'}
        </p>

        <div className="room-code-card">
          <span className="room-code-label">ROOM CODE</span>
          <strong>{room.room_code}</strong>
          <span className="room-code-help">Six characters · share it with your friend</span>
        </div>
        <p className="lobby-selection">{room.topic} <span>·</span> {room.level}</p>

        <div className="players-heading">
          <h2>PLAYERS</h2>
          <span>{players.length} / 2 CONNECTED</span>
        </div>
        <div className="player-slots">
          {[0, 1].map((seat) => {
            const player = players[seat]
            return (
              <div className={`player-slot ${player ? 'occupied' : 'empty'}`} key={seat}>
                <span className="player-number">0{seat + 1}</span>
                <span className="player-name">
                  {player ? player.name : 'WAITING FOR PLAYER'}
                </span>
                {player && (
                  <span className="player-badge">
                    {player.user_id === currentUserId ? 'YOU' : 'PLAYER'}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <p className={`lobby-status ${isReady ? 'ready' : ''}`} role="status">
          {isReady ? 'BOTH PLAYERS CONNECTED · BATTLE READY' : 'WAITING FOR SECOND PLAYER...'}
        </p>
        {lobbyError && <p className="form-error" role="alert">{lobbyError}</p>}
      </section>
    </main>
  )
}

function errorText(error) {
  if (error instanceof Error) return error.message
  if (error && typeof error.message === 'string') return error.message
  return 'An unexpected Supabase error occurred.'
}

function App() {
  const [userId, setUserId] = useState('')
  const [authError, setAuthError] = useState(
    supabase ? '' : 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
  )
  const [isAuthLoading, setIsAuthLoading] = useState(Boolean(supabase))
  const [isBusy, setIsBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [currentRoom, setCurrentRoom] = useState(null)
  const [players, setPlayers] = useState([])
  const [lobbyError, setLobbyError] = useState('')
  const [winner, setWinner] = useState(null)
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false)

  useEffect(() => {
    if (!supabase) return undefined

    let isMounted = true
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) setUserId(session?.user?.id ?? '')
    })

    async function startAnonymousSession() {
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
        if (sessionError) throw sessionError

        let user = sessionData.session?.user
        if (!user) {
          const { data, error } = await supabase.auth.signInAnonymously()
          if (error) throw error
          user = data.user
        }

        if (!user) throw new Error('Supabase did not return an authenticated user.')
        if (isMounted) {
          setUserId(user.id)
          setAuthError('')
        }
      } catch (error) {
        if (isMounted) setAuthError(`Anonymous sign-in failed: ${errorText(error)}`)
      } finally {
        if (isMounted) setIsAuthLoading(false)
      }
    }

    void startAnonymousSession()

    return () => {
      isMounted = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!userId || !supabase || currentRoom) return undefined

    let isMounted = true

    async function restoreActiveRoom() {
      try {
        const roomId = window.localStorage.getItem(ACTIVE_ROOM_KEY)
        if (!roomId) return

        const { data: roomData, error: roomError } = await supabase
          .from('rooms')
          .select('id, room_code, status, topic, level, question_id')
          .eq('id', roomId)
          .maybeSingle()
        if (roomError) throw roomError
        if (!roomData) {
          window.localStorage.removeItem(ACTIVE_ROOM_KEY)
          return
        }

        const { data: playerRows, error: playersError } = await supabase
          .from('room_players')
          .select('user_id, name, joined_at')
          .eq('room_id', roomId)
          .order('joined_at', { ascending: true })
        if (playersError) throw playersError
        if (!isMounted) return

        if (roomData.status === 'ready') {
          try {
            markQuestionAsSeen(roomData.question_id)
          } catch (error) {
            console.error('Could not save question history:', errorText(error))
          }
        }

        setCurrentRoom({
          room_id: roomData.id,
          room_code: roomData.room_code,
          status: roomData.status,
          topic: roomData.topic,
          level: roomData.level,
          question_id: roomData.question_id,
        })
        setPlayers(playerRows)
      } catch (error) {
        if (isMounted) setActionError(`Could not restore the active room: ${errorText(error)}`)
      }
    }

    void restoreActiveRoom()

    return () => {
      isMounted = false
    }
  }, [currentRoom, userId])

  useEffect(() => {
    if (!currentRoom?.room_id || currentRoom.status === 'ready' || !supabase) return undefined

    let isMounted = true
    const roomId = currentRoom.room_id

    async function loadRoom() {
      const { data: roomData, error: roomError } = await supabase
        .from('rooms')
        .select('id, room_code, status, topic, level, question_id')
        .eq('id', roomId)
        .maybeSingle()

      if (!isMounted) return
      if (roomError) {
        setLobbyError(`Could not load the room: ${roomError.message}`)
        return
      }
      if (!roomData) {
        setLobbyError('This room is no longer available.')
        return
      }

      const { data: playerRows, error: playersError } = await supabase
        .from('room_players')
        .select('user_id, name, joined_at')
        .eq('room_id', roomId)
        .order('joined_at', { ascending: true })

      if (!isMounted) return
      if (playersError) {
        setLobbyError(`Could not load the players: ${playersError.message}`)
        return
      }

      if (roomData.status === 'ready') {
        try {
          markQuestionAsSeen(roomData.question_id)
        } catch (error) {
          console.error('Could not save question history:', errorText(error))
        }
      }

      setCurrentRoom({
        room_id: roomData.id,
        room_code: roomData.room_code,
        status: roomData.status,
        topic: roomData.topic,
        level: roomData.level,
        question_id: roomData.question_id,
      })
      setPlayers(playerRows)
      setLobbyError('')
    }

    const channel = supabase
      .channel(`lobby:${roomId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'rooms', filter: `id=eq.${roomId}` },
        () => { void loadRoom() },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'room_players', filter: `room_id=eq.${roomId}` },
        () => { void loadRoom() },
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') void loadRoom()
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setLobbyError('Live updates could not connect. Check the Supabase Realtime setup.')
        }
      })

    void loadRoom()

    return () => {
      isMounted = false
      void supabase.removeChannel(channel)
    }
  }, [currentRoom?.room_id, currentRoom?.status])

  async function requestRoom(rpcName, parameters) {
    if (!supabase || !userId) {
      setActionError('Wait for anonymous sign-in to finish, then try again.')
      return
    }

    setIsBusy(true)
    setActionError('')

    try {
      const { data, error } = await supabase.rpc(rpcName, parameters)
      if (error) throw error
      if (!Array.isArray(data) || data.length === 0 || !data[0].room_id) {
        throw new Error('Supabase did not return the room details.')
      }

      window.localStorage.setItem(ACTIVE_ROOM_KEY, data[0].room_id)
      if (data[0].status === 'ready' && data[0].question_id) {
        try {
          markQuestionAsSeen(data[0].question_id)
        } catch (error) {
          console.error('Could not save question history:', errorText(error))
        }
      }
      setCurrentRoom(data[0])
    } catch (error) {
      setActionError(errorText(error))
    } finally {
      setIsBusy(false)
    }
  }

  function createRoom(name, topic, level) {
    try {
      const questionPool = getQuestionsFor(topic, level)
      const questionIds = new Set(questionPool.map((question) => question.id))
      const seenQuestions = readSeenQuestions()
      let availableQuestions = questionPool.filter((question) => !seenQuestions.includes(question.id))

      if (availableQuestions.length === 0 && questionPool.length > 0) {
        storeSeenQuestions(seenQuestions.filter((id) => !questionIds.has(id)))
        availableQuestions = questionPool
      }

      const selectedQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)]
      if (!selectedQuestion) {
        setActionError(`No questions are available for ${topic} at ${level} level.`)
        return
      }

      void requestRoom('create_room', {
        p_name: name,
        p_topic: topic,
        p_level: level,
        p_question_id: selectedQuestion.id,
      })
    } catch (error) {
      setActionError(`Could not select a question: ${errorText(error)}`)
    }
  }

  function joinRoom(code, name) {
    void requestRoom('join_room', { p_room_code: code, p_name: name })
  }

  if (currentRoom) {
    if (currentRoom.status === 'ready') {
      if (winner) {
        return (
          <Result
            currentUserId={userId}
            onPlayAgain={() => {
              setWinner(null)
              setCurrentRoom(null)
              setPlayers([])
              setActionError('')
              window.localStorage.removeItem(ACTIVE_ROOM_KEY)
            }}
            players={players}
            room={currentRoom}
            winner={winner}
          />
        )
      }

      return (
        <Battle
          key={`${currentRoom.room_id}:${currentRoom.question_id}`}
          currentUserId={userId}
          onWinner={(battleWinner) => {
            setWinner(battleWinner)
            setLobbyError('')
            window.localStorage.removeItem(ACTIVE_ROOM_KEY)
          }}
          players={players}
          room={currentRoom}
        />
      )
    }

    return (
      <LobbyScreen
        currentUserId={userId}
        lobbyError={lobbyError}
        players={players}
        room={currentRoom}
      />
    )
  }

  if (isLeaderboardOpen) {
    return <Leaderboard onHome={() => setIsLeaderboardOpen(false)} />
  }

  return (
    <HomeScreen
      actionError={actionError}
      authError={authError}
      isAuthenticated={Boolean(userId)}
      isAuthLoading={isAuthLoading}
      isBusy={isBusy}
      onCreateRoom={createRoom}
      onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
      onJoinRoom={joinRoom}
    />
  )
}

export default App
