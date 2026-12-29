import { useFrame, useThree } from '@react-three/fiber'

export function PerfProbe() {
  const gl = useThree((state) => state.gl)
  useFrame(() => {
    const info = gl.info
    window.__academyPerf = {
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs?.length ?? 0,
    }
  })
  return null
}

declare global {
  interface Window {
    __academyPerf?: {
      calls: number
      triangles: number
      geometries: number
      textures: number
      programs: number
    }
  }
}
