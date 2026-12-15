import coderMascotUrl from './assets/coder-mascot.svg'

const CERTIFICATE_WIDTH = 1600
const CERTIFICATE_HEIGHT = 1100

export function createCertificateId(roomCode) {
  const bytes = new Uint8Array(4)
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes)
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256)
    }
  }

  const shortId = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
  return `${roomCode}-${shortId}`
}

function drawCenteredText(context, text, y, {
  color = '#fff',
  family = 'Rajdhani',
  fontSize,
  maxWidth = 1320,
  weight = 600,
}) {
  let size = fontSize
  context.textAlign = 'center'
  context.textBaseline = 'alphabetic'

  while (size > 28) {
    context.font = `${weight} ${size}px ${family}`
    if (context.measureText(text).width <= maxWidth) break
    size -= 2
  }

  context.fillStyle = color
  context.fillText(text, CERTIFICATE_WIDTH / 2, y, maxWidth)
}

async function drawMascotWatermark(context) {
  const image = new Image()
  image.src = coderMascotUrl
  await image.decode()

  context.save()
  context.globalAlpha = 0.1
  context.drawImage(image, 850, 220, 640, 655)
  context.restore()
}

function drawVictorySeal(context) {
  const centerX = 1370
  const centerY = 835

  context.save()
  context.fillStyle = 'rgba(25, 9, 5, 0.92)'
  context.strokeStyle = '#D6B65B'
  context.lineWidth = 5
  context.beginPath()
  context.arc(centerX, centerY, 88, 0, Math.PI * 2)
  context.fill()
  context.stroke()

  context.strokeStyle = 'rgba(214, 182, 91, 0.7)'
  context.lineWidth = 2
  context.beginPath()
  context.arc(centerX, centerY, 75, 0, Math.PI * 2)
  context.stroke()

  context.fillStyle = '#E4C878'
  context.beginPath()
  for (let point = 0; point < 10; point += 1) {
    const angle = -Math.PI / 2 + point * Math.PI / 5
    const radius = point % 2 === 0 ? 24 : 11
    const x = centerX + Math.cos(angle) * radius
    const y = centerY - 15 + Math.sin(angle) * radius
    if (point === 0) context.moveTo(x, y)
    else context.lineTo(x, y)
  }
  context.closePath()
  context.fill()

  context.fillStyle = '#E4C878'
  context.font = '700 22px Rajdhani'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText('VICTORY', centerX, centerY + 28)
  context.restore()
}

export async function createCertificateImage({
  certificateId,
  date,
  level,
  topic,
  winnerName,
}) {
  if (document.fonts?.ready) await document.fonts.ready

  const canvas = document.createElement('canvas')
  canvas.width = CERTIFICATE_WIDTH
  canvas.height = CERTIFICATE_HEIGHT
  const context = canvas.getContext('2d')

  if (!context) throw new Error('This browser could not create the certificate image.')

  const background = context.createLinearGradient(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT)
  background.addColorStop(0, '#0B0000')
  background.addColorStop(0.52, '#210306')
  background.addColorStop(1, '#3A0005')
  context.fillStyle = background
  context.fillRect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT)

  const glow = context.createRadialGradient(1130, 520, 20, 1130, 520, 650)
  glow.addColorStop(0, 'rgba(214, 40, 40, 0.2)')
  glow.addColorStop(1, 'rgba(214, 40, 40, 0)')
  context.fillStyle = glow
  context.fillRect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT)

  context.save()
  context.beginPath()
  context.rect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT)
  context.clip()
  context.strokeStyle = 'rgba(228, 200, 120, 0.045)'
  context.lineWidth = 1
  for (let x = -CERTIFICATE_HEIGHT; x < CERTIFICATE_WIDTH; x += 72) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x + CERTIFICATE_HEIGHT, CERTIFICATE_HEIGHT)
    context.stroke()
  }
  context.restore()

  const vignette = context.createRadialGradient(800, 550, 350, 800, 550, 1000)
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)')
  vignette.addColorStop(0.7, 'rgba(0, 0, 0, 0.2)')
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.55)')
  context.fillStyle = vignette
  context.fillRect(0, 0, CERTIFICATE_WIDTH, CERTIFICATE_HEIGHT)

  await drawMascotWatermark(context)

  context.strokeStyle = '#D6B65B'
  context.lineWidth = 5
  context.strokeRect(38, 38, CERTIFICATE_WIDTH - 76, CERTIFICATE_HEIGHT - 76)
  context.strokeStyle = 'rgba(214, 182, 91, 0.55)'
  context.lineWidth = 2
  context.strokeRect(54, 54, CERTIFICATE_WIDTH - 108, CERTIFICATE_HEIGHT - 108)

  context.strokeStyle = '#D6B65B'
  context.lineWidth = 4
  for (const [x, y, directionX, directionY] of [
    [78, 78, 1, 1],
    [CERTIFICATE_WIDTH - 78, 78, -1, 1],
    [78, CERTIFICATE_HEIGHT - 78, 1, -1],
    [CERTIFICATE_WIDTH - 78, CERTIFICATE_HEIGHT - 78, -1, -1],
  ]) {
    context.beginPath()
    context.moveTo(x, y + directionY * 52)
    context.lineTo(x, y)
    context.lineTo(x + directionX * 52, y)
    context.stroke()
  }

  context.textAlign = 'center'
  context.font = '400 54px Anton'
  const codeWidth = context.measureText('CODE').width
  const battleWidth = context.measureText('BATTLE').width
  const logoGap = 20
  const logoStart = (CERTIFICATE_WIDTH - codeWidth - battleWidth - logoGap) / 2
  context.textAlign = 'left'
  context.fillStyle = '#FFFFFF'
  context.fillText('CODE', logoStart, 152)
  context.fillStyle = '#D62828'
  context.fillText('BATTLE', logoStart + codeWidth + logoGap, 152)

  context.strokeStyle = 'rgba(214, 182, 91, 0.65)'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(280, 190)
  context.lineTo(1320, 190)
  context.stroke()

  drawCenteredText(context, 'CERTIFICATE OF VICTORY', 310, {
    color: '#E4C878',
    family: 'Anton',
    fontSize: 74,
    maxWidth: 1400,
    weight: 400,
  })
  drawCenteredText(context, 'AWARDED TO', 405, {
    color: '#D8C9C9',
    fontSize: 26,
    maxWidth: 1200,
    weight: 700,
  })
  drawCenteredText(context, winnerName, 520, {
    color: '#FFFFFF',
    family: 'Anton',
    fontSize: 92,
    maxWidth: 1320,
    weight: 400,
  })

  context.strokeStyle = 'rgba(214, 182, 91, 0.65)'
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(360, 585)
  context.lineTo(1240, 585)
  context.stroke()

  drawCenteredText(context, `${topic}  ·  ${level}`, 680, {
    color: '#E4C878',
    fontSize: 38,
    maxWidth: 1320,
    weight: 700,
  })
  drawCenteredText(context, 'Won a live 1v1 coding battle', 765, {
    color: '#FFFFFF',
    fontSize: 32,
    maxWidth: 1320,
    weight: 600,
  })
  drawVictorySeal(context)
  drawCenteredText(context, `DATE  ·  ${date}`, 900, {
    color: '#D8C9C9',
    fontSize: 26,
    maxWidth: 1320,
    weight: 600,
  })
  drawCenteredText(context, `CERTIFICATE ID  ·  ${certificateId}`, 965, {
    color: '#E4C878',
    fontSize: 24,
    maxWidth: 1320,
    weight: 700,
  })

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('The certificate image could not be generated.'))
      }
    }, 'image/png')
  })
}
