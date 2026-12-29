import {
  BoxGeometry,
  CylinderGeometry,
  MeshStandardMaterial,
  type Material,
} from 'three'

const boxes = new Map<string, BoxGeometry>()
const cylinders = new Map<string, CylinderGeometry>()
const materials = new Map<string, MeshStandardMaterial>()

export function boxGeometry(w: number, h: number, d: number) {
  const key = `${w}x${h}x${d}`
  let geometry = boxes.get(key)
  if (!geometry) {
    geometry = new BoxGeometry(w, h, d)
    boxes.set(key, geometry)
  }
  return geometry
}

export function cylinderGeometry(top: number, bottom: number, height: number, sides = 12) {
  const key = `${top}x${bottom}x${height}x${sides}`
  let geometry = cylinders.get(key)
  if (!geometry) {
    geometry = new CylinderGeometry(top, bottom, height, sides)
    cylinders.set(key, geometry)
  }
  return geometry
}

export function stoneMaterial(color: string, roughness = 0.88) {
  const key = `${color}:${roughness}`
  let material = materials.get(key)
  if (!material) {
    material = new MeshStandardMaterial({ color, roughness, metalness: 0.04 })
    materials.set(key, material)
  }
  return material
}

export function sharedMaterial(key: string, create: () => MeshStandardMaterial): Material {
  let material = materials.get(key)
  if (!material) {
    material = create()
    materials.set(key, material)
  }
  return material
}
