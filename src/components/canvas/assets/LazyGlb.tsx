import { useGLTF } from '@react-three/drei'
import { Component, Suspense, useEffect, useState, type ReactNode } from 'react'
import { getEnvironmentAsset } from '../../../game/config/assets'
import { useAssetStatus } from '../../../game/assets/status'

function FallbackProp({ kind }: { kind: 'shelf' | 'urn' }) {
  if (kind === 'urn') {
    return (
      <mesh castShadow position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.56, 8]} />
        <meshStandardMaterial color="#6a5646" roughness={0.84} />
      </mesh>
    )
  }
  return (
    <mesh castShadow position={[0, 1.1, 0]}>
      <boxGeometry args={[1.6, 2.2, 0.38]} />
      <meshStandardMaterial color="#5a3b28" roughness={0.78} />
    </mesh>
  )
}

class AssetErrorBoundary extends Component<
  { fallback: ReactNode; onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene.clone()} />
}

export function LazyGlb({
  id,
  position,
}: {
  id: string
  position: [number, number, number]
}) {
  const asset = getEnvironmentAsset(id)
  const [available, setAvailable] = useState<boolean | null>(null)
  const markLoading = useAssetStatus((state) => state.markLoading)
  const markReady = useAssetStatus((state) => state.markReady)
  const markMissing = useAssetStatus((state) => state.markMissing)

  useEffect(() => {
    let cancelled = false
    markLoading(id)
    fetch(asset.url, { method: 'HEAD' })
      .then((response) => {
        if (cancelled) return
        const type = response.headers.get('content-type') ?? ''
        const isModel = response.ok && !type.includes('text/html')
        if (!isModel) {
          markMissing(id)
          setAvailable(false)
          return
        }
        setAvailable(true)
      })
      .catch(() => {
        if (cancelled) return
        markMissing(id)
        setAvailable(false)
      })
    return () => {
      cancelled = true
    }
  }, [asset.url, id, markLoading, markMissing])

  const fallback = <FallbackProp kind={asset.fallback} />

  return (
    <group position={position}>
      {available === true ? (
        <AssetErrorBoundary
          fallback={fallback}
          onError={() => markMissing(id)}
        >
          <Suspense fallback={fallback}>
            <ReadyGlb id={id} url={asset.url} onReady={markReady} />
          </Suspense>
        </AssetErrorBoundary>
      ) : (
        fallback
      )}
    </group>
  )
}

function ReadyGlb({
  id,
  url,
  onReady,
}: {
  id: string
  url: string
  onReady: (id: string) => void
}) {
  useEffect(() => {
    onReady(id)
  }, [id, onReady])
  return <GlbModel url={url} />
}
