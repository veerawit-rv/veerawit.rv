import { create } from 'zustand'
import type { CountryCode } from '@/lib/constants'

interface SanctuaryState {
  activeCountry: CountryCode | null
  isImmersive: boolean
  isOracleOpen: boolean
  setActiveCountry: (code: CountryCode | null) => void
  toggleImmersive: () => void
  toggleOracle: () => void
}

export const useSanctuaryStore = create<SanctuaryState>((set) => ({
  activeCountry: null,
  isImmersive: false,
  isOracleOpen: false,
  setActiveCountry: (code) => set({ activeCountry: code }),
  toggleImmersive: () => set((s) => ({ isImmersive: !s.isImmersive })),
  toggleOracle: () => set((s) => ({ isOracleOpen: !s.isOracleOpen })),
}))
