import { useCallback, useEffect, useRef, useState } from 'react'
import { createCertificateId, createCertificateImage } from './certificate'
import {
  COACH_MUTE_STORAGE_KEY,
  createBattleResultMessage,
  loadEnglishCoachVoice,
  readCoachMutedPreference,
} from './coachMessages'
import coderMascotUrl from './assets/coder-mascot.svg'

function Result({ currentUserId, onPlayAgain, players, room, winner }) {
  const didWin = winner.winner_user_id === currentUserId
  const playerWinnerName = players
    .find((player) => player.user_id === winner.winner_user_id)
    ?.name?.trim()
  const savedWinnerName = playerWinnerName || winner.winner_name?.trim() || ''
  const currentPlayerName = players
    .find((player) => player.user_id === currentUserId)
    ?.name?.trim()
  const [coachMessage] = useState(() => createBattleResultMessage({
    didWin,
    playerName: didWin ? savedWinnerName || 'Coder' : currentPlayerName || 'Coder',
  }))
  const [coachMuted, setCoachMuted] = useState(readCoachMutedPreference)
  const [coachVoiceNote, setCoachVoiceNote] = useState('')
  const [enteredName, setEnteredName] = useState('')
  const [certificateId] = useState(() => createCertificateId(room.room_code))
  const [battleDate] = useState(() => {
    const date = winner.finished_at ? new Date(winner.finished_at) : new Date()
    return Number.isNaN(date.getTime()) ? new Date() : date
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [certificatePreparation, setCertificatePreparation] = useState({
    name: '',
    blob: null,
    error: '',
  })
  const [certificateActionError, setCertificateActionError] = useState('')
  const coachMutedRef = useRef(coachMuted)
  const speechGenerationRef = useRef(0)
  const certificateName = savedWinnerName || enteredName.trim()
  const certificateBlob = certificatePreparation.name === certificateName
    ? certificatePreparation.blob
    : null
  const certificateError = certificatePreparation.name === certificateName
    ? certificatePreparation.error || certificateActionError
    : certificateActionError
  const isPreparingCertificate = didWin
    && Boolean(certificateName)
    && certificatePreparation.name !== certificateName
  const supportsShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  const displayDate = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(battleDate)

  const stopResultSpeech = useCallback(() => {
    speechGenerationRef.current += 1
    window.speechSynthesis?.cancel()
  }, [])

  function toggleCoachMuted() {
    stopResultSpeech()
    const nextMuted = !coachMutedRef.current
    coachMutedRef.current = nextMuted
    setCoachMuted(nextMuted)

    try {
      window.localStorage.setItem(COACH_MUTE_STORAGE_KEY, String(nextMuted))
    } catch (error) {
      console.error('Could not save AI Coach voice preference:', error)
    }
  }

  useEffect(() => {
    let isCurrent = true
    const generation = speechGenerationRef.current + 1
    speechGenerationRef.current = generation

    const stopWhenLeaving = () => {
      isCurrent = false
      stopResultSpeech()
    }

    async function speakResultMessage() {
      if (coachMutedRef.current) return
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        setCoachVoiceNote('Voice playback is unavailable; the message is shown as text.')
        return
      }

      try {
        const voice = await loadEnglishCoachVoice()
        if (!isCurrent || generation !== speechGenerationRef.current || coachMutedRef.current) return
        if (!voice) {
          setCoachVoiceNote('No en-IN or en-US voice is available; the message is shown as text.')
          return
        }

        const utterance = new window.SpeechSynthesisUtterance(coachMessage.text)
        utterance.voice = voice
        utterance.lang = voice.lang
        utterance.rate = coachMessage.rate
        utterance.pitch = coachMessage.pitch
        window.speechSynthesis.speak(utterance)
      } catch (error) {
        console.error('Could not speak AI Coach result message:', error)
        if (isCurrent && generation === speechGenerationRef.current) {
          setCoachVoiceNote('Voice playback is unavailable; the message is shown as text.')
        }
      }
    }

    window.addEventListener('pagehide', stopWhenLeaving)
    void speakResultMessage()

    return () => {
      isCurrent = false
      window.removeEventListener('pagehide', stopWhenLeaving)
      stopResultSpeech()
    }
  }, [coachMessage, stopResultSpeech])

  useEffect(() => {
    if (!didWin || !certificateName) return undefined

    let isCurrent = true
    const timeout = window.setTimeout(() => {
      async function prepareCertificate() {
        try {
          const blob = await createCertificateImage({
            certificateId,
            date: displayDate,
            level: room.level || 'Unknown',
            topic: room.topic || 'Unknown',
            winnerName: certificateName,
          })
          if (isCurrent) setCertificatePreparation({ name: certificateName, blob, error: '' })
        } catch (error) {
          if (isCurrent) {
            setCertificatePreparation({
              name: certificateName,
              blob: null,
              error: error instanceof Error ? error.message : 'Could not generate the certificate.',
            })
          }
        }
      }

      void prepareCertificate()
    }, 250)

    return () => {
      isCurrent = false
      window.clearTimeout(timeout)
    }
  }, [certificateId, certificateName, didWin, displayDate, room.level, room.topic])

  function downloadCertificate() {
    stopResultSpeech()
    if (!certificateBlob || isProcessing) return

    try {
      setCertificateActionError('')
      const url = URL.createObjectURL(certificateBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `code-battle-certificate-${room.room_code}.png`
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (error) {
      setCertificateActionError(error instanceof Error ? error.message : 'Could not download the certificate.')
    }
  }

  async function shareCertificate() {
    stopResultSpeech()
    if (!certificateBlob || isProcessing || !supportsShare) return

    setIsProcessing(true)
    setCertificateActionError('')
    try {
      const file = new File([certificateBlob], `code-battle-certificate-${room.room_code}.png`, {
        type: 'image/png',
      })
      const shareData = navigator.canShare?.({ files: [file] })
        ? {
            files: [file],
            title: 'Code Battle Certificate of Victory',
            text: `${certificateName} won a live 1v1 coding battle in ${room.topic || 'Unknown'} · ${room.level || 'Unknown'}. Certificate ID: ${certificateId}`,
          }
        : {
            title: 'Code Battle Certificate of Victory',
            text: `${certificateName} won a live 1v1 coding battle in ${room.topic || 'Unknown'} · ${room.level || 'Unknown'}. Certificate ID: ${certificateId}`,
          }

      await navigator.share(shareData)
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setCertificateActionError(error instanceof Error ? error.message : 'Could not share the certificate.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <main className="result-page">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Code Battle home">
          CODE <span>BATTLE</span>
        </a>
      </header>
      <section className="result-panel">
        <p className="eyebrow"><span className="eyebrow-line" /> BATTLE COMPLETE</p>
        <h1>{didWin ? 'VICTORY' : 'DEFEAT'}</h1>
        <p className="result-caption">{didWin ? 'First to solve all the tests.' : 'Your rival solved all the tests first.'}</p>
        <div className="winner-card">
          <span>WINNER</span>
          <strong>{certificateName || 'Winner'}</strong>
        </div>
        <aside aria-label="AI Coach result message" className="result-coach" role="status">
          <div className="ai-coach-bubble">
            <div className="ai-coach-header">
              <strong>AI COACH</strong>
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
            <p>{coachMessage.text}</p>
            {coachVoiceNote && <small className="ai-coach-note">{coachVoiceNote}</small>}
          </div>
          <div className={`ai-coach-mascot ${didWin ? 'happy' : ''}`} aria-hidden="true">
            <img src={coderMascotUrl} alt="" />
            <span className="ai-coach-blink" />
          </div>
        </aside>
        {didWin && (
          <div className="certificate-actions">
            {!savedWinnerName && (
              <label className="certificate-name-field">
                <span>NAME ON CERTIFICATE</span>
                <input
                  autoComplete="name"
                  maxLength={40}
                  onChange={(event) => setEnteredName(event.target.value)}
                  placeholder="ENTER YOUR NAME"
                  required
                  value={enteredName}
                />
              </label>
            )}
            <div className="certificate-button-row">
              <button
                className="primary-button"
                disabled={!certificateBlob || isPreparingCertificate || isProcessing}
                onClick={downloadCertificate}
                type="button"
              >
                {isPreparingCertificate ? 'PREPARING...' : 'DOWNLOAD CERTIFICATE'}
              </button>
              {supportsShare && (
                <button
                  className="secondary-button"
                  disabled={!certificateBlob || isPreparingCertificate || isProcessing}
                  onClick={shareCertificate}
                  type="button"
                >
                  SHARE
                </button>
              )}
            </div>
            {certificateError && <p className="form-error" role="alert">{certificateError}</p>}
          </div>
        )}
        <button
          className="primary-button"
          onClick={() => {
            stopResultSpeech()
            onPlayAgain()
          }}
          type="button"
        >
          PLAY AGAIN
        </button>
      </section>
    </main>
  )
}

export default Result
