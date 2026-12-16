export const COACH_MUTE_STORAGE_KEY = 'codeBattleCoachMuted'

const resultMessages = {
  winner: [
    (name) => `Boom, ${name}—you crushed it! That was some clean code. Go grab your certificate, champion!`,
    (name) => `Fantastic work, ${name}! Your solution raced through every test. Go claim that certificate; you earned it!`,
    (name) => `Victory looks good on you, ${name}! You kept your logic sharp. Go collect your certificate, coding star!`,
    (name) => `What a finish, ${name}! The tests are cheering for your code. Your certificate is waiting, champion!`,
    (name) => `Brilliant battle, ${name}! You solved it with style. Go grab that certificate and enjoy the win!`,
  ],
  loser: [
    (name) => `Good fight, ${name}! Every great coder loses a few battles. Learn from it, come back stronger, and next time the win is yours!`,
    (name) => `Nice effort, ${name}! This round was practice in disguise. Take a breath, learn one thing, and come back stronger!`,
    (name) => `You gave it a real try, ${name}! Every bug is a tiny lesson. Keep going; the next win could be yours!`,
    (name) => `Tough round, ${name}! Even pros miss a beat sometimes. Read the error message carefully; it points to the line, and you've got this!`,
    (name) => `Good battle, ${name}! Your persistence is leveling up. Rest, regroup, and come back for the rematch!`,
  ],
}

export function readCoachMutedPreference() {
  try {
    return window.localStorage.getItem(COACH_MUTE_STORAGE_KEY) === 'true'
  } catch (error) {
    console.error('Could not read AI Coach voice preference:', error)
    return false
  }
}

function chooseEnglishVoice(voices) {
  const normalizedVoices = voices.map((voice) => ({
    voice,
    language: voice.lang.toLowerCase(),
  }))

  return normalizedVoices.find(({ language }) => language === 'en-in')?.voice
    ?? normalizedVoices.find(({ language }) => language === 'en-us')?.voice
}

export function loadEnglishCoachVoice() {
  const synthesis = window.speechSynthesis
  if (!synthesis) return Promise.resolve(null)

  const availableVoice = chooseEnglishVoice(synthesis.getVoices())
  if (availableVoice) return Promise.resolve(availableVoice)

  return new Promise((resolve) => {
    let isResolved = false
    let timeoutId

    function finishLoading() {
      if (isResolved) return
      isResolved = true
      window.clearTimeout(timeoutId)
      synthesis.removeEventListener('voiceschanged', finishLoading)
      resolve(chooseEnglishVoice(synthesis.getVoices()))
    }

    synthesis.addEventListener('voiceschanged', finishLoading)
    timeoutId = window.setTimeout(finishLoading, 1500)
  })
}

export function createBattleResultMessage({ didWin, playerName }) {
  const name = String(playerName || 'Coder').trim().slice(0, 40) || 'Coder'
  const mood = didWin ? 'winner' : 'loser'
  const variations = resultMessages[mood]
  const text = variations[Math.floor(Math.random() * variations.length)](name)

  return {
    mood,
    text,
    rate: didWin ? 1.08 : 0.95,
    pitch: didWin ? 1.22 : 1.05,
  }
}
