import { useCallback, useEffect, useRef, useState } from 'react'
import Editor from '@monaco-editor/react'
import {
  COACH_MUTE_STORAGE_KEY,
  loadEnglishCoachVoice,
  readCoachMutedPreference,
} from './coachMessages'
import { explainPythonError } from './errorCoach'
import { getQuestionById } from './questions'
import { supabase } from './supabase'
import coderMascotUrl from './assets/coder-mascot.svg'

const EXECUTION_TIMEOUT_MS = 5000
const COACH_USE_LIMIT = 2

function Battle({ currentUserId, onWinner, players, room }) {
  const question = getQuestionById(room.question_id)

  if (!question) {
    return (
      <main className="battle-page">
        <p className="runtime-error" role="alert">
          The question stored in this room is not available in this version. Create a new room to continue.
        </p>
      </main>
    )
  }

  return (
    <BattleSession
      key={`${room.room_id}:${room.question_id}`}
      currentUserId={currentUserId}
      onWinner={onWinner}
      players={players}
      question={question}
      room={room}
    />
  )
}

function BattleSession({ currentUserId, onWinner, players, question, room }) {
  const coachStorageKey = `codeBattleCoachUses:${room.room_id}:${room.question_id}:${currentUserId}`
  const [coachUses, setCoachUses] = useState(() => {
    try {
      const savedUses = Number(window.localStorage.getItem(coachStorageKey))
      return Number.isInteger(savedUses) ? Math.min(COACH_USE_LIMIT, Math.max(0, savedUses)) : 0
    } catch (error) {
      console.error('Could not read AI Coach usage:', error)
      return 0
    }
  })
  const [code, setCode] = useState(question.starterCode)
  const [runtimeStatus, setRuntimeStatus] = useState('loading')
  const [runtimeError, setRuntimeError] = useState('')
  const [winnerError, setWinnerError] = useState('')
  const [isRecordingWinner, setIsRecordingWinner] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [workerGeneration, setWorkerGeneration] = useState(0)
  const [result, setResult] = useState(null)
  const [coachHint, setCoachHint] = useState(null)
  const [coachError, setCoachError] = useState('')
  const [coachLanguage, setCoachLanguage] = useState('english')
  const [coachMuted, setCoachMuted] = useState(readCoachMutedPreference)
  const [isCoachCelebrating, setIsCoachCelebrating] = useState(false)
  const [voiceIssue, setVoiceIssue] = useState('')
  const workerRef = useRef(null)
  const timeoutRef = useRef(null)
  const resultPanelRef = useRef(null)
  const celebrationTimeoutRef = useRef(null)
  const runCodeRef = useRef(code)
  const codeRevisionRef = useRef(0)
  const runCodeRevisionRef = useRef(0)
  const requestIdRef = useRef(0)
  const runModeRef = useRef('sample')
  const coachUsesRef = useRef(coachUses)
  const pendingCoachUsesRef = useRef(0)
  const coachGenerationRef = useRef(0)
  const coachMutedRef = useRef(coachMuted)

  const handleWinner = useCallback((winner) => {
    try {
      window.localStorage.removeItem(coachStorageKey)
    } catch (error) {
      console.error('Could not clear AI Coach usage:', error)
    }
    onWinner(winner)
  }, [coachStorageKey, onWinner])

  const dismissCoach = useCallback(() => {
    coachGenerationRef.current += 1
    window.clearTimeout(celebrationTimeoutRef.current)
    celebrationTimeoutRef.current = null
    window.speechSynthesis?.cancel()
    setCoachHint(null)
    setCoachError('')
    setIsCoachCelebrating(false)
    setVoiceIssue('')
  }, [])

  const showCoachCelebration = useCallback(() => {
    coachGenerationRef.current += 1
    window.speechSynthesis?.cancel()
    window.clearTimeout(celebrationTimeoutRef.current)
    setCoachHint(null)
    setCoachError('')
    setVoiceIssue('')
    setIsCoachCelebrating(true)
    celebrationTimeoutRef.current = window.setTimeout(() => {
      setIsCoachCelebrating(false)
      celebrationTimeoutRef.current = null
    }, 2200)
  }, [])

  const speakCoachHint = useCallback(async (hint, generation) => {
    if (coachMutedRef.current) return
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setVoiceIssue('speech')
      return
    }

    try {
      const voice = await loadEnglishCoachVoice()
      if (generation !== coachGenerationRef.current || coachMutedRef.current) return
      if (!voice) {
        setVoiceIssue('speech')
        return
      }

      const speechText = hint.spoken.trim().split(/\s+/).slice(0, 28).join(' ')
      const utterance = new window.SpeechSynthesisUtterance(speechText)
      utterance.lang = voice.lang
      utterance.rate = 1
      utterance.pitch = 1.15
      utterance.voice = voice
      window.speechSynthesis.speak(utterance)
    } catch (error) {
      console.error('Could not speak AI Coach hint:', error)
      setVoiceIssue('speech')
    }
  }, [])

  useEffect(() => {
    const stopSpeech = () => {
      coachGenerationRef.current += 1
      window.speechSynthesis?.cancel()
    }
    window.addEventListener('pagehide', stopSpeech)
    return () => {
      window.removeEventListener('pagehide', stopSpeech)
      stopSpeech()
      window.clearTimeout(celebrationTimeoutRef.current)
      try {
        window.localStorage.removeItem(coachStorageKey)
      } catch (error) {
        console.error('Could not clear AI Coach usage:', error)
      }
    }
  }, [coachStorageKey])

  useEffect(() => {
    if (result || runtimeError) {
      resultPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [result, runtimeError])

  const claimWinner = useCallback(async () => {
    setIsRecordingWinner(true)
    setWinnerError('')

    try {
      const { data, error } = await supabase.rpc('claim_winner', {
        p_room_id: room.room_id,
        p_all_tests_passed: true,
      })
      if (error) throw error
      if (!Array.isArray(data) || data.length === 0 || !data[0].winner_user_id) {
        throw new Error('Supabase did not return the winner details.')
      }

      handleWinner(data[0])
    } catch (error) {
      setWinnerError(`Could not record the winner: ${error instanceof Error ? error.message : 'Unexpected Supabase error.'}`)
    } finally {
      setIsRecordingWinner(false)
    }
  }, [handleWinner, room.room_id])

  useEffect(() => {
    let isMounted = true
    const roomId = room.room_id

    async function loadWinner() {
      const { data, error } = await supabase
        .from('room_results')
        .select('winner_user_id, winner_name, finished_at')
        .eq('room_id', roomId)
        .maybeSingle()

      if (!isMounted) return
      if (error) {
        setWinnerError(`Could not check the winner: ${error.message}`)
        return
      }

      if (data) handleWinner(data)
    }

    const channel = supabase
      .channel(`result:${roomId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'room_results', filter: `room_id=eq.${roomId}` },
        () => { void loadWinner() },
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') void loadWinner()
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setWinnerError('Live result updates could not connect. Check the Supabase Realtime setup.')
        }
      })

    void loadWinner()

    return () => {
      isMounted = false
      void supabase.removeChannel(channel)
    }
  }, [handleWinner, room.room_id])

  useEffect(() => {
    let isMounted = true
    const worker = new Worker(`${import.meta.env.BASE_URL}pyodide.worker.js`)
    workerRef.current = worker

    worker.onmessage = (event) => {
      if (!isMounted) return

      if (event.data.type === 'ready') {
        setRuntimeStatus('ready')
        setRuntimeError('')
        return
      }

      if (event.data.type === 'init_error') {
        setRuntimeStatus('error')
        setRuntimeError(`Could not load Python: ${event.data.message}`)
        return
      }

      if (event.data.type === 'result' && event.data.requestId === requestIdRef.current) {
        window.clearTimeout(timeoutRef.current)
        timeoutRef.current = null
        setIsRunning(false)

        const testResult = event.data.result
        const message = testResult.all_passed
          ? runModeRef.current === 'sample'
            ? 'Sample test passed.'
            : 'All tests passed. Recording the winner...'
          : testResult.message

        setResult({
          ...testResult,
          kind: testResult.all_passed ? 'success' : 'error',
          message,
          mode: runModeRef.current,
        })

        if (!testResult.all_passed && testResult.error_type) {
          setCoachHint(null)
          setCoachError('')
          setVoiceIssue('')

          if (
            runCodeRevisionRef.current === codeRevisionRef.current
            && coachUsesRef.current + pendingCoachUsesRef.current < COACH_USE_LIMIT
          ) {
            const coachGeneration = coachGenerationRef.current + 1
            coachGenerationRef.current = coachGeneration
            pendingCoachUsesRef.current += 1

            void explainPythonError({
              errorType: testResult.error_type,
              traceback: testResult.traceback ?? '',
              code: runCodeRef.current,
              errorMessage: testResult.message ?? '',
            })
              .then((hint) => {
                if (
                  requestIdRef.current === event.data.requestId
                  && runCodeRevisionRef.current === codeRevisionRef.current
                  && coachGenerationRef.current === coachGeneration
                ) {
                  const nextCoachUses = coachUsesRef.current + 1
                  coachUsesRef.current = nextCoachUses
                  setCoachUses(nextCoachUses)
                  try {
                    window.localStorage.setItem(coachStorageKey, String(nextCoachUses))
                  } catch (error) {
                    console.error('Could not save AI Coach usage:', error)
                  }
                  setCoachHint({ ...hint, requestId: event.data.requestId })
                  void speakCoachHint(hint, coachGeneration)
                }
              })
              .catch((error) => {
                console.error('Could not prepare AI Coach hint:', error)
                if (
                  runCodeRevisionRef.current === codeRevisionRef.current
                  && coachGenerationRef.current === coachGeneration
                ) {
                  setCoachError('The AI Coach could not prepare a hint for this error.')
                }
              })
              .finally(() => {
                pendingCoachUsesRef.current = Math.max(0, pendingCoachUsesRef.current - 1)
              })
          }
        }

        if (
          testResult.all_passed
          && runCodeRevisionRef.current === codeRevisionRef.current
        ) {
          showCoachCelebration()
        }

        if (testResult.all_passed && runModeRef.current === 'all') {
          void claimWinner()
        }
      }
    }

    worker.onerror = (event) => {
      if (!isMounted) return
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
      setIsRunning(false)
      setRuntimeStatus('error')
      setRuntimeError(`Python worker error: ${event.message}`)
    }

    return () => {
      isMounted = false
      window.clearTimeout(timeoutRef.current)
      worker.terminate()
      if (workerRef.current === worker) workerRef.current = null
    }
  }, [
    claimWinner,
    coachStorageKey,
    showCoachCelebration,
    speakCoachHint,
    workerGeneration,
  ])

  function runTests(mode) {
    const worker = workerRef.current
    if (!worker || runtimeStatus !== 'ready') return

    dismissCoach()
    const tests = mode === 'sample' ? [question.tests[0]] : question.tests
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    runCodeRef.current = code
    runCodeRevisionRef.current = codeRevisionRef.current
    runModeRef.current = mode
    setResult(null)
    setCoachHint(null)
    setCoachError('')
    setRuntimeError('')
    setIsRunning(true)

    timeoutRef.current = window.setTimeout(() => {
      worker.terminate()
      if (workerRef.current === worker) workerRef.current = null
      timeoutRef.current = null
      setIsRunning(false)
      setRuntimeStatus('loading')
      setResult({
        kind: 'error',
        message: 'Execution exceeded 5 seconds and was stopped.',
        passed: 0,
        total: tests.length,
      })
      setWorkerGeneration((generation) => generation + 1)
    }, EXECUTION_TIMEOUT_MS)

    worker.postMessage({
      type: 'run',
      requestId,
      code,
      functionName: question.functionName,
      tests,
    })
  }

  function changeCoachLanguage(language) {
    setCoachLanguage(language)
  }

  function toggleCoachMuted() {
    coachGenerationRef.current += 1
    const nextMuted = !coachMutedRef.current
    coachMutedRef.current = nextMuted
    setCoachMuted(nextMuted)
    if (nextMuted) window.speechSynthesis?.cancel()

    try {
      window.localStorage.setItem(COACH_MUTE_STORAGE_KEY, String(nextMuted))
    } catch (error) {
      console.error('Could not save AI Coach voice preference:', error)
    }
  }

  const statusText = runtimeError
    ? 'PYTHON UNAVAILABLE'
    : runtimeStatus === 'ready'
      ? 'PYTHON READY'
      : 'LOADING PYTHON...'

  return (
    <main className="battle-page">
      <header className="battle-header">
        <a className="wordmark" href="#home" aria-label="Code Battle home">
          CODE <span>BATTLE</span>
        </a>
        <div className="battle-players" aria-label="Players in this battle">
          {players.map((player) => (
            <span className="battle-player" key={player.user_id}>
              {player.name}
              {player.user_id === currentUserId && <small>YOU</small>}
            </span>
          ))}
        </div>
        <span className="battle-room-code">{room.room_code}</span>
      </header>

      <div className="battle-layout">
        <section className="problem-panel" aria-labelledby="question-title">
          <div className="question-label">
            <span>{room.topic} · PYTHON CHALLENGE</span>
            <span>{room.level}</span>
          </div>
          <h1 id="question-title">{question.title}</h1>
          <p className="question-description">{question.description}</p>
          <p className="function-hint">
            Implement <code>{question.functionName}()</code> using the provided function signature.
          </p>

          <div className="sample-cases">
            <section>
              <h2>Sample Input</h2>
              <pre>{question.sampleInput}</pre>
            </section>
            <section>
              <h2>Sample Output</h2>
              <pre>{question.sampleOutput}</pre>
            </section>
          </div>
          <p className="test-count">4 test cases · Run checks the sample, Submit checks all</p>
        </section>

        <section className="editor-panel" aria-label="Python solution editor">
          <div className="editor-heading">
            <span>YOUR SOLUTION</span>
            <span className={`runtime-status ${runtimeError ? 'error' : ''}`} role="status">
              <i aria-hidden="true" />
              {statusText}
            </span>
          </div>
          <div className="monaco-wrap">
            <Editor
              height="420px"
              language="python"
              loading={<div className="editor-loading">Loading code editor...</div>}
              onChange={(value) => {
                codeRevisionRef.current += 1
                setCode(value ?? '')
                dismissCoach()
              }}
              options={{
                ariaLabel: 'Python solution code',
                automaticLayout: true,
                fontSize: 15,
                minimap: { enabled: false },
                padding: { top: 16 },
                scrollBeyondLastLine: false,
                tabSize: 4,
              }}
              theme="vs-dark"
              value={code}
            />
          </div>
          <div className="editor-actions">
            <span className={`coach-hints-left ${coachUses >= COACH_USE_LIMIT ? 'depleted' : ''}`} role="status">
              Hints left: {COACH_USE_LIMIT - coachUses}
            </span>
            <button
              className="secondary-button"
              disabled={isRunning || isRecordingWinner || runtimeStatus !== 'ready'}
              onClick={() => runTests('sample')}
              type="button"
            >
              RUN SAMPLE
            </button>
            <button
              className="primary-button"
              disabled={isRunning || isRecordingWinner || runtimeStatus !== 'ready'}
              onClick={() => runTests('all')}
              type="button"
            >
              {isRunning ? 'RUNNING...' : isRecordingWinner ? 'RECORDING...' : 'SUBMIT'}
            </button>
          </div>
          {runtimeError && (
            <p className="runtime-error" ref={resultPanelRef} role="alert">
              {runtimeError}
            </p>
          )}
          {winnerError && <p className="runtime-error" role="alert">{winnerError}</p>}
          {result && (
            <div
              className={`run-result ${result.kind}`}
              ref={resultPanelRef}
              role={result.kind === 'error' ? 'alert' : 'status'}
            >
              <strong>{result.kind === 'success' ? 'PASSED' : 'CHECK FAILED'}</strong>
              <span>{result.message}</span>
              {result.passed !== undefined && (
                <small>{result.passed} / {result.total} tests passed</small>
              )}
            </div>
          )}
          {coachError && <p className="runtime-error" role="alert">{coachError}</p>}
          {(coachHint || isCoachCelebrating) && (
            <aside aria-label="AI Coach hint" className="ai-coach" role="status">
              <div className="ai-coach-bubble">
                <div className="ai-coach-header">
                  <strong>AI COACH</strong>
                  {coachHint && (
                    <span>
                      {coachLanguage === 'english'
                        ? `Line ${coachHint.line}`
                        : `வரி ${coachHint.line}`}
                    </span>
                  )}
                  <button
                    aria-label="Close AI Coach"
                    className="ai-coach-close"
                    onClick={dismissCoach}
                    type="button"
                  >
                    X
                  </button>
                </div>
                <div className="ai-coach-controls">
                  <div className="ai-coach-language" aria-label="Coach language" role="group">
                    <button
                      aria-pressed={coachLanguage === 'english'}
                      className={coachLanguage === 'english' ? 'active' : ''}
                      onClick={() => changeCoachLanguage('english')}
                      type="button"
                    >
                      English
                    </button>
                    <button
                      aria-pressed={coachLanguage === 'tamil'}
                      className={coachLanguage === 'tamil' ? 'active' : ''}
                      onClick={() => changeCoachLanguage('tamil')}
                      type="button"
                    >
                      தமிழ்
                    </button>
                  </div>
                  <button
                    aria-label={coachMuted ? 'Unmute AI Coach voice' : 'Mute AI Coach voice'}
                    aria-pressed={!coachMuted}
                    className="ai-coach-mute"
                    onClick={toggleCoachMuted}
                    title={coachMuted ? 'Unmute voice' : 'Mute voice'}
                    type="button"
                  >
                    {coachMuted ? '🔇' : '🔊'}
                  </button>
                </div>
                {coachHint && (
                  <>
                    <p>{coachHint[coachLanguage].explanation}</p>
                    <p>
                      <strong>{coachLanguage === 'english' ? 'HINT:' : 'குறிப்பு:'}</strong>{' '}
                      {coachHint[coachLanguage].hint}
                    </p>
                    <small>Hints left: {COACH_USE_LIMIT - coachUses}</small>
                  </>
                )}
                {isCoachCelebrating && (
                  <p className="ai-coach-happy">
                    {coachLanguage === 'english' ? 'Super! Fixed!' : 'அருமை! சரிசெய்துவிட்டீர்கள்!'}
                  </p>
                )}
                {voiceIssue && (
                  <small className="ai-coach-note">
                    {coachLanguage === 'tamil'
                      ? 'ஆங்கிலக் குரல் கிடைக்கவில்லை; உரை மட்டும் காட்டப்படுகிறது.'
                      : 'English voice is unavailable; showing text only.'}
                  </small>
                )}
              </div>
              <div className={`ai-coach-mascot ${isCoachCelebrating ? 'happy' : ''}`} aria-hidden="true">
                <img src={coderMascotUrl} alt="" />
                <span className="ai-coach-blink" />
              </div>
            </aside>
          )}
        </section>
      </div>
    </main>
  )
}

export default Battle
