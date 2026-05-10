'use client'

import { useState } from 'react'
import { ARTWORKS, getArtworksByCountry, getArtworksByMaterial, getArtworksByEnergy } from '@/lib/data'
import type { ActiveFilters } from '@/components/collections/FilterBar'
import { FilterBar, CollectionsGrid } from '@/components/collections'
import type { CountryCode } from '@/lib/constants'
import type { MaterialCategory, EnergyType } from '@/lib/data'

const INITIAL_FILTERS: ActiveFilters = { origin: null, material: null, energy: null }

function filterArtworks(filters: ActiveFilters) {
  let results = ARTWORKS
  if (filters.origin) results = results.filter((a) => a.countryCode === filters.origin)
  if (filters.material) results = results.filter((a) => a.materialCategory === filters.material)
  if (filters.energy) results = results.filter((a) => a.energy.includes(filters.energy!))
  return results
}

export function CollectionsClient() {
  const [filters, setFilters] = useState<ActiveFilters>(INITIAL_FILTERS)
  const filtered = filterArtworks(filters)

  return (
    <>
      <FilterBar filters={filters} onChange={setFilters} total={filtered.length} />
      <div className="px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <CollectionsGrid artworks={filtered} />
      </div>
    </>
  )
}
