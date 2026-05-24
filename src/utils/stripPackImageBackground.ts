type StripMode = 'pack' | 'card'

function processPixels(px: Uint8ClampedArray, mode: StripMode) {
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i]
    const g = px[i + 1]
    const b = px[i + 2]
    const brightness = (r + g + b) / 3

    // Only remove flat white matte — keep dark artwork backgrounds intact
    if (brightness > 245) {
      px[i + 3] = 0
    } else if (brightness > 220) {
      px[i + 3] = Math.min(px[i + 3], Math.floor((255 - brightness) * 8))
    }

    // Pack PNGs: remove pure-black corners only
    if (mode === 'pack' && r < 12 && g < 12 && b < 12) {
      px[i + 3] = 0
    }
  }
}

export function stripImageToDataUrl(image: HTMLImageElement, mode: StripMode = 'pack'): string {
  const canvas = document.createElement('canvas')
  canvas.width = image.width
  canvas.height = image.height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(image, 0, 0)
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
  processPixels(data.data, mode)
  ctx.putImageData(data, 0, 0)
  return canvas.toDataURL('image/png')
}
