import { useCallback, useEffect, useRef, useState } from 'react'
import Editor from '@monaco-editor/react'
import { getQuestionById } from './questions'
import { supabase } from './supabase'

const EXECUTION_TIMEOUT_MS = 5000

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
      currentUserId={currentUserId}
      onWinner={onWinner}
      players={players}
      question={question}
      room={room}
    />
  )
}

function BattleSession({ currentUserId, onWinner, players, question, room }) {
  const [code, setCode] = useState(question.starterCode)
  const [runtimeStatus, setRuntimeStatus] = useState('loading')
  const [runtimeError, setRuntimeError] = useState('')
  const [winnerError, setWinnerError] = useState('')
  const [isRecordingWinner, setIsRecordingWinner] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [workerGeneration, setWorkerGeneration] = useState(0)
  const [result, setResult] = useState(null)
  const workerRef = useRef(null)
  const timeoutRef = useRef(null)
  const requestIdRef = useRef(0)
  const runModeRef = useRef('sample')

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

      onWinner(data[0])
    } catch (error) {
      setWinnerError(`Could not record the winner: ${error instanceof Error ? error.message : 'Unexpected Supabase error.'}`)
    } finally {
      setIsRecordingWinner(false)
    }
  }, [onWinner, room.room_id])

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

      if (data) onWinner(data)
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
  }, [onWinner, room.room_id])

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
  }, [claimWinner, workerGeneration])

  function runTests(mode) {
    const worker = workerRef.current
    if (!worker || runtimeStatus !== 'ready') return

    const tests = mode === 'sample' ? [question.tests[0]] : question.tests
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    runModeRef.current = mode
    setResult(null)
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
              onChange={(value) => setCode(value ?? '')}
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
          {runtimeError && <p className="runtime-error" role="alert">{runtimeError}</p>}
          {winnerError && <p className="runtime-error" role="alert">{winnerError}</p>}
          {result && (
            <div className={`run-result ${result.kind}`} role={result.kind === 'error' ? 'alert' : 'status'}>
              <strong>{result.kind === 'success' ? 'PASSED' : 'CHECK FAILED'}</strong>
              <span>{result.message}</span>
              {result.passed !== undefined && (
                <small>{result.passed} / {result.total} tests passed</small>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Battle
