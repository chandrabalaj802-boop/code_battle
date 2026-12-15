import { useEffect, useState } from 'react'
import { createCertificateId, createCertificateImage } from './certificate'

function Result({ currentUserId, onPlayAgain, players, room, winner }) {
  const didWin = winner.winner_user_id === currentUserId
  const playerWinnerName = players
    .find((player) => player.user_id === winner.winner_user_id)
    ?.name?.trim()
  const savedWinnerName = playerWinnerName || winner.winner_name?.trim() || ''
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
        <button className="primary-button" onClick={onPlayAgain} type="button">
          PLAY AGAIN
        </button>
      </section>
    </main>
  )
}

export default Result
