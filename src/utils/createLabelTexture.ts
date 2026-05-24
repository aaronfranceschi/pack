import * as THREE from 'three'

/** Fallback when no image URL is ready — procedural label for prototyping */
export function createLabelTexture(
  label: string,
  accent: string,
  options?: { width?: number; height?: number },
): THREE.CanvasTexture {
  const width = options?.width ?? 512
  const height = options?.height ?? 768
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, '#0f172a')
  grad.addColorStop(0.5, '#1e293b')
  grad.addColorStop(1, '#020617')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  ctx.strokeStyle = accent
  ctx.lineWidth = 12
  ctx.strokeRect(24, 24, width - 48, height - 48)

  ctx.fillStyle = accent
  ctx.globalAlpha = 0.15
  ctx.beginPath()
  ctx.arc(width / 2, height * 0.38, 120, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.fillStyle = '#f8fafc'
  ctx.font = 'bold 48px Outfit, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(label, width / 2, height * 0.55)

  ctx.fillStyle = accent
  ctx.font = '600 28px Outfit, system-ui, sans-serif'
  ctx.fillText('MYSTERY PACK', width / 2, height * 0.62)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
