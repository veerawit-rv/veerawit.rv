import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SacredCollectionState {
  ids: string[]
  add: (id: string) => void
  remove: (id: string) => void
  has: (id: string) => boolean
  toggle: (id: string) => void
}

export const useSacredCollection = create<SacredCollectionState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids : [...s.ids, id] })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((i) => i !== id) })),
      has: (id) => get().ids.includes(id),
      toggle: (id) => {
        const has = get().ids.includes(id)
        set((s) => ({ ids: has ? s.ids.filter((i) => i !== id) : [...s.ids, id] }))
      },
    }),
    { name: 'dewaart-sacred-collection' }
  )
)
