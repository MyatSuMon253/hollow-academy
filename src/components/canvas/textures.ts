import { CanvasTexture, MeshStandardMaterial, SRGBColorSpace } from 'three'

function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export function makeStoneTexture(
  base: readonly [number, number, number],
  tilesX: number,
  tilesY: number,
): CanvasTexture {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2D canvas unavailable')
  ctx.fillStyle = '#241f1c'
  ctx.fillRect(0, 0, size, size)
  const tileW = size / tilesX
  const tileH = size / tilesY
  for (let y = 0; y < tilesY; y += 1) {
    for (let x = 0; x < tilesX; x += 1) {
      const n = hash(x + 2, y + 5)
      const r = Math.round(base[0] + (n - 0.5) * 30)
      const g = Math.round(base[1] + (hash(y, x + 1) - 0.5) * 26)
      const b = Math.round(base[2] + (hash(x + 4, y) - 0.5) * 18)
      ctx.fillStyle = `rgb(${r} ${g} ${b})`
      ctx.fillRect(x * tileW + 3, y * tileH + 3, tileW - 6, tileH - 6)
    }
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export function makeInscriptionTexture(lines: readonly string[]): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2D canvas unavailable')
  ctx.fillStyle = '#4a433c'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = '#b08d57'
  ctx.lineWidth = 8
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48)
  ctx.fillStyle = '#f0e2c8'
  ctx.textAlign = 'center'
  ctx.font = '46px Palatino, Georgia, serif'
  lines.forEach((line, index) => {
    ctx.fillText(line, canvas.width / 2, 150 + index * 78)
  })
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

let floorMat: MeshStandardMaterial | null = null
let wallMat: MeshStandardMaterial | null = null

export function getFloorMaterial(): MeshStandardMaterial {
  if (!floorMat) {
    floorMat = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.94, metalness: 0.03 })
    floorMat.map = makeStoneTexture([118, 111, 102], 6, 6)
  }
  return floorMat
}

export function getWallMaterial(): MeshStandardMaterial {
  if (!wallMat) {
    wallMat = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0.04 })
    wallMat.map = makeStoneTexture([92, 86, 80], 4, 6)
  }
  return wallMat
}
