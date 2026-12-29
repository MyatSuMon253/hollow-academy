import { create } from 'zustand'

interface AssetStatus {
  loading: string[]
  missing: string[]
  markLoading: (id: string) => void
  markReady: (id: string) => void
  markMissing: (id: string) => void
}

export const useAssetStatus = create<AssetStatus>((set) => ({
  loading: [],
  missing: [],
  markLoading: (id) =>
    set((state) => ({
      loading: state.loading.includes(id) ? state.loading : [...state.loading, id],
    })),
  markReady: (id) =>
    set((state) => ({
      loading: state.loading.filter((entry) => entry !== id),
    })),
  markMissing: (id) =>
    set((state) => ({
      loading: state.loading.filter((entry) => entry !== id),
      missing: state.missing.includes(id) ? state.missing : [...state.missing, id],
    })),
}))
