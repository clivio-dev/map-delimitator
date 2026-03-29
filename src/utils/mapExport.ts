import type { Zone } from '../types/Zone'

function loadImage(imageSrc: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not load image for map export.'))
    image.src = imageSrc
  })
}

function buildFileName(): string {
  const now = new Date()
  const safe = now.toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19)
  return `map-export-${safe}.png`
}

export async function exportMapWithWhiteZones(imageSrc: string, zones: Zone[]): Promise<void> {
  const image = await loadImage(imageSrc)

  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight

  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('Could not initialize canvas context for map export.')
  }

  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  context.fillStyle = '#ffffff'

  zones.forEach((zone) => {
    if (zone.polygon.length < 3) {
      return
    }

    context.beginPath()
    context.moveTo(zone.polygon[0][0], zone.polygon[0][1])
    for (let pointIndex = 1; pointIndex < zone.polygon.length; pointIndex += 1) {
      const [x, y] = zone.polygon[pointIndex]
      context.lineTo(x, y)
    }
    context.closePath()
    context.fill()
  })

  const outputUrl = canvas.toDataURL('image/png')
  const link = document.createElement('a')
  link.href = outputUrl
  link.download = buildFileName()
  link.click()
}