import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type RefObject } from 'react'
import type { AnimationAction } from 'three'
import { CENTER_HEIGHT, PLAYER } from '../../../game/config/player'

export function AnimatedStudent({ url, speed }: { url: string; speed: RefObject<number> }) {
  const { scene, animations } = useGLTF(url)
  const { actions, names } = useAnimations(animations, scene)
  const current = useRef<AnimationAction | null>(null)
  const idle = names.find((name) => /^idle$/i.test(name)) ?? names[0]
  const walk = names.find((name) => /^walk(ing)?$/i.test(name)) ?? idle
  const run = names.find((name) => /^run(ning)?$/i.test(name)) ?? walk

  useFrame(() => {
    const clip = speed.current < 0.1 ? idle : speed.current > PLAYER.speed + 0.5 ? run : walk
    const next = actions[clip]
    if (!next || current.current === next) return
    current.current?.fadeOut(0.18)
    next.reset().fadeIn(0.18).play()
    current.current = next
  })

  return <primitive object={scene} position-y={-CENTER_HEIGHT} />
}
