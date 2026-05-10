import type { CountryCode } from '@/lib/constants'

export type MaterialCategory = 'Bronze' | 'Stone' | 'Wood' | 'Textile' | 'Gilt'
export type IconType = 'lotus' | 'flame' | 'hand' | 'eye' | 'mountain' | 'moon'
export type EnergyType = 'Peace' | 'Power' | 'Protection' | 'Devotion' | 'Wisdom' | 'Abundance' | 'Transformation' | 'Liberation'

export interface ProvenanceEntry {
  year: string
  location: string
  description: string
}

export interface ArtworkAttribute {
  label: string
  value: string
  icon: IconType
}

export interface Artwork {
  id: string
  title: string
  countryCode: CountryCode
  origin: string
  period: string
  century: string
  material: string
  materialCategory: MaterialCategory
  dimensions: string
  weight: string
  condition: string
  symbolism: string
  deity: string
  traditions: string[]
  energy: EnergyType[]
  description: string
  longDescription: string
  provenance: ProvenanceEntry[]
  attributes: ArtworkAttribute[]
  imageSrc?: string
  modelSrc?: string
  isAvailable: boolean
  isFeatured: boolean
}

export const ARTWORKS: Artwork[] = [
  {
    id: 'shiva-nataraja-chola-bronze',
    title: 'Shiva Nataraja — Lord of the Cosmic Dance',
    countryCode: 'IN',
    origin: 'Tamil Nadu, South India',
    period: 'Chola Dynasty',
    century: '11th Century CE',
    material: 'Bronze (Panchaloha)',
    materialCategory: 'Bronze',
    dimensions: '68 × 54 × 16 cm',
    weight: '4.2 kg',
    condition: 'Excellent — Minor patination consistent with age',
    symbolism: 'The Ananda Tandava represents the cosmic cycle of creation, preservation, and dissolution. Fire in the upper left hand (agni) symbolizes destruction; the drum (damaru) in the upper right, creation; the abhaya mudra grants fearlessness; the raised left foot points to liberation.',
    deity: 'Shiva / Nataraja',
    traditions: ['Shaivism', 'Chola', 'South Indian'],
    energy: ['Power', 'Transformation', 'Liberation'],
    description: 'A supreme example of Chola bronze casting — the pinnacle of South Indian sacred metalwork.',
    longDescription: 'This magnificent Chola-period Nataraja represents the apex of Indian sacred bronze casting. The figure dances within the prabhamandala — a ring of flames symbolizing the endless cycle of samsara. The composition achieves perfect visual balance: the dynamic dance gesture is counterweighted by the serene face, expressing the divine paradox of ecstasy within stillness. The five-alloy panchaloha composition — gold, silver, copper, zinc, and iron — was chosen to embody the five elements of the universe.',
    provenance: [
      { year: 'c. 1050 CE', location: 'Thanjavur Temple Complex, Tamil Nadu', description: 'Commissioned by a Chola-era priest for consecrated temple worship' },
      { year: '1920', location: 'Private South Indian Collection', description: 'Acquired through temple dissolution during the colonial period' },
      { year: '1968', location: 'Private Collection, Geneva', description: 'Purchased at Sotheby\'s London — authenticated by Prof. Heinrich Zimmer' },
      { year: '2024', location: 'The Dewaart, Bangkok', description: 'Acquired directly from the Geneva estate with full documentation' },
    ],
    attributes: [
      { label: 'Material', value: 'Lost-Wax Bronze (Panchaloha)', icon: 'flame' },
      { label: 'Deity', value: 'Shiva Nataraja', icon: 'eye' },
      { label: 'Mudra', value: 'Abhaya · Gajahasta · Ananda Tandava', icon: 'hand' },
      { label: 'Origin', value: 'Tamil Nadu, South India', icon: 'mountain' },
      { label: 'Period', value: 'Chola Dynasty, c. 1050 CE', icon: 'moon' },
      { label: 'Lotus Base', value: 'Padmasana — Sacred Lotus Throne', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: 'green-tara-pala-gilt-copper',
    title: 'Green Tara — Swift Goddess of Compassion',
    countryCode: 'NP',
    origin: 'Kathmandu Valley, Nepal',
    period: 'Pala-influenced Newari',
    century: '12th Century CE',
    material: 'Gilt Copper with Turquoise Inlay',
    materialCategory: 'Gilt',
    dimensions: '42 × 28 × 14 cm',
    weight: '2.8 kg',
    condition: 'Very Good — Original gilding largely intact, minor restoration to halo',
    symbolism: 'Green Tara (Syamatara) embodies active compassion — she is depicted in the posture of royal ease (lalitasana), ready to spring to the aid of those who call upon her. The green color symbolizes vitality, enlightened action, and the overcoming of fear.',
    deity: 'Green Tara / Syamatara',
    traditions: ['Vajrayana', 'Newari', 'Pala Buddhist'],
    energy: ['Peace', 'Wisdom', 'Protection'],
    description: 'A jewel of Kathmandu Valley craftsmanship — luminous gilding over masterful copper repoussé.',
    longDescription: 'Sculpted by a Newari master craftsman in the Pala tradition, this Green Tara demonstrates the extraordinary technical sophistication of 12th-century Kathmandu. The delicate turquoise inlay at the crown and ornaments represents the sky — Tara\'s limitless compassion. The fire-gilding (fire-gilt method) has produced a warm, luminous gold surface that centuries of devotional butter lamp smoke have deepened to an extraordinary amber hue.',
    provenance: [
      { year: 'c. 1150 CE', location: 'Private Shrine, Kathmandu Valley', description: 'Created for a wealthy Newar merchant family\'s private worship' },
      { year: '1934', location: 'Collected after Nepal Earthquake', description: 'Salvaged and preserved by a Kathmandu antiquarian' },
      { year: '1972', location: 'European Private Collection, Zürich', description: 'Acquired by a Swiss collector specializing in Himalayan art' },
      { year: '2024', location: 'The Dewaart, Bangkok', description: 'Acquired with Swiss collector estate, full export documentation' },
    ],
    attributes: [
      { label: 'Material', value: 'Fire-Gilt Copper Repoussé', icon: 'flame' },
      { label: 'Deity', value: 'Green Tara / Syamatara', icon: 'eye' },
      { label: 'Mudra', value: 'Varada (Giving) · Vitarka (Teaching)', icon: 'hand' },
      { label: 'Origin', value: 'Kathmandu Valley, Nepal', icon: 'mountain' },
      { label: 'Period', value: 'Newari-Pala, c. 1150 CE', icon: 'moon' },
      { label: 'Inlay', value: 'Turquoise, Coral — Sky & Vitality', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: 'mandalay-buddha-lacquered-teak',
    title: 'Mandalay Buddha — The Enlightened Sovereign',
    countryCode: 'MM',
    origin: 'Mandalay, Upper Burma',
    period: 'Konbaung Dynasty',
    century: '19th Century CE',
    material: 'Lacquered & Gilded Teak',
    materialCategory: 'Wood',
    dimensions: '95 × 42 × 32 cm',
    weight: '6.1 kg',
    condition: 'Excellent — Gilding vivid, lacquer stable, minor loss to base decoration',
    symbolism: 'The Mandalay style Buddha embodies the moment of Enlightenment (Maravijaya) — the right hand touches the earth (bhumisparsha mudra), calling the earth goddess to witness his awakening. The flame atop the head (ushnisha flame) represents wisdom burning away ignorance.',
    deity: 'Shakyamuni Buddha / Maravijaya',
    traditions: ['Theravada', 'Mandalay', 'Konbaung'],
    energy: ['Peace', 'Devotion'],
    description: 'Royal Mandalay court craftsmanship — vivid gilded lacquer over masterfully carved teak.',
    longDescription: 'Crafted in the royal workshops of Mandalay during the reign of the last Burmese kings, this figure exemplifies the Mandalay style: elongated proportions, slightly downcast eyes reflecting inner absorption, and the distinctive flame-topped ushnisha. The lacquerwork employs the traditional thayo technique — a mixture of lacquer and ash applied in multiple layers, sanded, and finally gilded with pure gold leaf. The warmth of the teak grain is subtly perceptible beneath the gilding, lending the piece an organic life.',
    provenance: [
      { year: 'c. 1870 CE', location: 'Royal Palace Workshops, Mandalay', description: 'Commissioned by the Konbaung court as a royal monastery dedication piece' },
      { year: '1885', location: 'Collected after Fall of Mandalay', description: 'Preserved by a British civil servant who recognized its exceptional quality' },
      { year: '1960', location: 'Private Collection, London', description: 'Passed through the family as an heirloom over three generations' },
      { year: '2023', location: 'The Dewaart, Bangkok', description: 'Acquired from the London estate auction with full provenance chain' },
    ],
    attributes: [
      { label: 'Material', value: 'Gold-Leafed Lacquer over Carved Teak', icon: 'flame' },
      { label: 'Deity', value: 'Shakyamuni Buddha (Maravijaya)', icon: 'eye' },
      { label: 'Mudra', value: 'Bhumisparsha — Earth-Touching', icon: 'hand' },
      { label: 'Origin', value: 'Mandalay, Upper Burma', icon: 'mountain' },
      { label: 'Period', value: 'Konbaung Dynasty, c. 1870 CE', icon: 'moon' },
      { label: 'Style', value: 'Mandalay Royal Court Tradition', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: false,
  },
  {
    id: 'sukhothai-walking-buddha',
    title: 'Sukhothai Walking Buddha — Grace Incarnate',
    countryCode: 'TH',
    origin: 'Sukhothai Province, North-Central Thailand',
    period: 'Sukhothai Kingdom',
    century: '14th Century CE',
    material: 'Bronze',
    materialCategory: 'Bronze',
    dimensions: '112 × 38 × 28 cm',
    weight: '8.9 kg',
    condition: 'Good — Beautiful green patina, minor repairs to right hand gesture',
    symbolism: 'The Walking Buddha (Pang Lila) is the supreme achievement of Sukhothai iconography — virtually unique to Thai Buddhist art. The figure embodies the Buddha descending from Tavatimsa heaven after teaching the Dharma to his mother. The four-armed pose creates a rhythmic walking movement of extraordinary grace.',
    deity: 'Shakyamuni Buddha (Pang Lila)',
    traditions: ['Theravada', 'Sukhothai', 'Central Thai'],
    energy: ['Peace', 'Wisdom', 'Liberation'],
    description: 'The Walking Buddha — Thailand\'s supreme artistic gift to world Buddhist art.',
    longDescription: 'No other Buddhist tradition produced the Walking Buddha (Pang Lila) with such grace as Sukhothai. This bronze exemplifies the style at its highest: the sinuous body flowing like water, the flame ushnisha like a living tongue of fire, and the right hand raised in the abhaya mudra while the left hangs naturally. The deep green patina — centuries in the making — only enhances the sense that this is a living being momentarily transformed into bronze.',
    provenance: [
      { year: 'c. 1360 CE', location: 'Wat Chang Lom, Sukhothai', description: 'Cast for the walking ambulatory gallery of the royal monastery' },
      { year: '1893', location: 'Bangkok Royal Collection', description: 'Transferred to Bangkok after Sukhothai fell into disrepair' },
      { year: '1954', location: 'Private Thai Collector', description: 'Deaccessioned from a minor royal collection' },
      { year: '2022', location: 'The Dewaart, Bangkok', description: 'Acquired with full Thai government export documentation' },
    ],
    attributes: [
      { label: 'Material', value: 'Lost-Wax Bronze', icon: 'flame' },
      { label: 'Deity', value: 'Shakyamuni Buddha (Pang Lila)', icon: 'eye' },
      { label: 'Mudra', value: 'Abhaya (Fearlessness) — Walking', icon: 'hand' },
      { label: 'Origin', value: 'Sukhothai Province, Thailand', icon: 'mountain' },
      { label: 'Period', value: 'Sukhothai Kingdom, c. 1360 CE', icon: 'moon' },
      { label: 'Patina', value: 'Natural Green — 6 Centuries of Devotion', icon: 'lotus' },
    ],
    isAvailable: false,
    isFeatured: true,
  },
  {
    id: 'bhairava-thangka-drukpa',
    title: 'Mahakala Bhairava — Guardian of the Dharma',
    countryCode: 'BT',
    origin: 'Paro Dzong, Bhutan',
    period: 'Drukpa Kagyu Tradition',
    century: '18th Century CE',
    material: 'Thangka on Silk (Mineral Pigments)',
    materialCategory: 'Textile',
    dimensions: '78 × 52 cm (painting) · 140 × 68 cm (with brocade)',
    weight: '0.6 kg',
    condition: 'Very Good — Colors vivid, silk brocade original, minor foxing to lower edge',
    symbolism: 'Mahakala Bhairava, the wrathful protector, dances upon a corpse symbolizing the ego. His four arms each hold a ritual implement: skull cup (kapala) filled with blood, chopper (kartri), fresh skull (mundamala), and the trident (trishula). His third eye sees the truth beyond illusion.',
    deity: 'Mahakala Bhairava',
    traditions: ['Drukpa Kagyu', 'Vajrayana', 'Bhutanese'],
    energy: ['Power', 'Protection', 'Transformation'],
    description: 'A masterwork of Bhutanese thangka painting — rare Paro Dzong tradition with exceptional mineral pigments.',
    longDescription: 'Painted by a master thangka artist at Paro Dzong under the direction of the Je Khenpo (Chief Abbot of Bhutan), this Mahakala Bhairava thangka follows the precise iconographic specifications of the Drukpa Kagyu lineage. The lapis lazuli blue ground, ground from Afghan stone, has retained extraordinary depth and luminosity. The 22-karat gold detailing was applied using traditional khar chu — a mineral gold solution that bonds permanently with the silk ground. This piece was actively used in protector deity ceremonies for over two centuries.',
    provenance: [
      { year: 'c. 1740 CE', location: 'Paro Dzong, Bhutan', description: 'Commissioned by the 9th Je Khenpo for the Mahakala Lhakhang protector chapel' },
      { year: '1910', location: 'Monastic Collection, Thimphu', description: 'Transferred to Thimphu as part of a dzong reorganization' },
      { year: '1979', location: 'Private Collection, New York', description: 'Acquired by a Tibetan Buddhist practitioner with monastery blessing' },
      { year: '2023', location: 'The Dewaart, Bangkok', description: 'Acquired with Bhutanese government cultural export permit' },
    ],
    attributes: [
      { label: 'Material', value: 'Silk, Mineral Pigments, 22k Gold', icon: 'flame' },
      { label: 'Deity', value: 'Mahakala Bhairava — Protector', icon: 'eye' },
      { label: 'Implements', value: 'Kapala · Kartri · Trishula', icon: 'hand' },
      { label: 'Origin', value: 'Paro Dzong, Bhutan', icon: 'mountain' },
      { label: 'Period', value: 'Drukpa Kagyu, c. 1740 CE', icon: 'moon' },
      { label: 'Ground', value: 'Lapis Lazuli Blue — Hand-ground Stone', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: false,
  },
  {
    id: 'prajnaparamita-gilt-bronze',
    title: 'Prajnaparamita — Perfection of Transcendent Wisdom',
    countryCode: 'NP',
    origin: 'Licchavi period, Kathmandu Valley',
    period: 'Licchavi Dynasty',
    century: '9th Century CE',
    material: 'Gilt Bronze',
    materialCategory: 'Gilt',
    dimensions: '36 × 22 × 12 cm',
    weight: '2.1 kg',
    condition: 'Exceptional — Among the finest known examples of Licchavi gilt bronze',
    symbolism: 'Prajnaparamita, the "Perfection of Wisdom," is the Mother of all Buddhas — it is from her that all Buddhas attain enlightenment. Seated in dhyanasana (meditation posture), she holds the Prajnaparamita sutra — the most fundamental text of Mahayana Buddhism — and the red lotus of compassion.',
    deity: 'Prajnaparamita — Mother of Buddhas',
    traditions: ['Mahayana', 'Licchavi', 'Newari'],
    energy: ['Wisdom', 'Liberation', 'Peace'],
    description: 'Among the finest known Licchavi gilt bronzes — a supreme achievement of 9th-century Nepal.',
    longDescription: 'This Prajnaparamita represents the very summit of Licchavi-period Nepalese bronzecasting. The Licchavi dynasty (4th-9th century CE) produced Nepal\'s first golden age of art, and this figure — with its extraordinary refinement of casting, the almost impossibly delicate fingers, and the transcendent serenity of the face — stands as testament to that achievement. The gilding technique, applied in multiple thin layers over a red-ochre ground, has produced a warm, deep gold tone of remarkable beauty. The textured lotus base with its individualized petals is itself a masterpiece of Licchavi craftsmanship.',
    provenance: [
      { year: 'c. 850 CE', location: 'Changu Narayan Temple Area, Nepal', description: 'Created for a Mahayana monastery in the Licchavi royal capital' },
      { year: '1930', location: 'Indian Private Collection, Calcutta', description: 'Acquired by a Bengali collector of Himalayan antiquities' },
      { year: '1975', location: 'Private Collection, Paris', description: 'Purchased at Hôtel Drouot, Paris — authenticated by Prof. Mary Slusser' },
      { year: '2024', location: 'The Dewaart, Bangkok', description: 'Acquired from the Paris estate with full academic documentation' },
    ],
    attributes: [
      { label: 'Material', value: 'Multi-layer Fire-Gilt Bronze', icon: 'flame' },
      { label: 'Deity', value: 'Prajnaparamita — Mother of Buddhas', icon: 'eye' },
      { label: 'Mudra', value: 'Dhyana (Meditation) · Holding Sutra', icon: 'hand' },
      { label: 'Origin', value: 'Licchavi-era Kathmandu Valley', icon: 'mountain' },
      { label: 'Period', value: 'Licchavi Dynasty, c. 850 CE', icon: 'moon' },
      { label: 'Lotus', value: 'Eight-Petal Padmasana — Licchavi Style', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: 'avalokiteshvara-medieval-stone',
    title: 'Avalokiteshvara — The Lord Who Looks Down with Compassion',
    countryCode: 'NP',
    origin: 'Patan (Lalitpur), Kathmandu Valley',
    period: 'Medieval Newari',
    century: '13th Century CE',
    material: 'Black Stone (Schist)',
    materialCategory: 'Stone',
    dimensions: '58 × 32 × 18 cm',
    weight: '9.4 kg',
    condition: 'Good — Natural weathering, original surface texture fully intact',
    symbolism: 'Avalokiteshvara (Lokesvara) is the Bodhisattva of infinite compassion who hears the cries of all sentient beings. The multiple arms (here in the Shadakshari form with 6 arms) each hold sacred implements: lotus, mala, jewel, water vessel, and the defining lotus held at the heart.',
    deity: 'Avalokiteshvara / Lokesvara',
    traditions: ['Vajrayana', 'Newari', 'Medieval Nepali'],
    energy: ['Protection', 'Devotion', 'Wisdom'],
    description: 'A defining work of Medieval Newari stone sculpture — powerful, intimate, and profoundly devotional.',
    longDescription: 'Carved from the distinctive black schist of the Kathmandu Valley, this Avalokiteshvara exemplifies the mature medieval Newari sculptural tradition. The stone has been worked to a surface of extraordinary refinement — the drapery folds, the jewelry details, the delicate fingers of the multiple arms, all executed with complete mastery. The figure was almost certainly the central deity of a private family shrine in Patan, worshipped daily through offerings and prayer. Centuries of devotional red ochre application have accumulated in the carved recesses, adding to the piece\'s numinous quality.',
    provenance: [
      { year: 'c. 1250 CE', location: 'Private Shrine, Patan (Lalitpur)', description: 'Carved for a wealthy Newari merchant family\'s private worship chapel' },
      { year: '1905', location: 'Kathmandu Valley, Nepal', description: 'Documented by Sylvain Lévi during his survey of Nepalese sculpture' },
      { year: '1963', location: 'Private Collection, London', description: 'Acquired by a British diplomat stationed in Kathmandu' },
      { year: '2023', location: 'The Dewaart, Bangkok', description: 'Acquired with full export documentation from the London estate' },
    ],
    attributes: [
      { label: 'Material', value: 'Black Schist — Kathmandu Valley', icon: 'flame' },
      { label: 'Deity', value: 'Avalokiteshvara (Shadakshari Form)', icon: 'eye' },
      { label: 'Arms', value: 'Six Arms — Lotus, Mala, Jewel, Vessel', icon: 'hand' },
      { label: 'Origin', value: 'Patan (Lalitpur), Nepal', icon: 'mountain' },
      { label: 'Period', value: 'Medieval Newari, c. 1250 CE', icon: 'moon' },
      { label: 'Patina', value: 'Devotional Red Ochre Accumulation', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: false,
  },
  {
    id: 'ganesha-vijayanagara-granite',
    title: 'Ganesha — Lord of New Beginnings',
    countryCode: 'IN',
    origin: 'Hampi (Vijayanagara), Karnataka',
    period: 'Vijayanagara Empire',
    century: '15th Century CE',
    material: 'Granite',
    materialCategory: 'Stone',
    dimensions: '72 × 44 × 26 cm',
    weight: '38 kg',
    condition: 'Excellent — Remarkable surface preservation, original finish largely intact',
    symbolism: 'Ganesha, the remover of obstacles, is depicted here in the Vijayanagara style: robust, joyful, and crowned with an elaborate mukuta. His four arms hold the modaka (sweet), the lotus, the tusk (broken in his own legend), and the ankusha (goad). The rat at his feet — his sacred vehicle — gazes up with devotion.',
    deity: 'Ganesha / Ganapati',
    traditions: ['Shaivism', 'Vijayanagara', 'South Indian'],
    energy: ['Abundance', 'Protection', 'Power'],
    description: 'Vijayanagara granite at its most powerful — massive, joyful, and radiating prosperity.',
    longDescription: 'Carved from the distinctive pink-grey granite of the Deccan plateau, this Ganesha embodies the confident prosperity of Vijayanagara civilization at its height. The Vijayanagara sculptors developed a distinctive handling of granite — working the stone to express warmth and vitality rather than the cold hardness one might expect. This Ganesha positively radiates abundance: the full belly, the joyful expression, the elaborate crown with its intricate openwork — all are executed in a material that seems transformed by the sculptor\'s devotion.',
    provenance: [
      { year: 'c. 1430 CE', location: 'Hampi Bazaar Temple, Vijayanagara', description: 'Temple inscription records consecration under Devaraya II' },
      { year: '1565', location: 'Recovered after Battle of Talikota', description: 'Preserved by local devotees after the Vijayanagara capital was sacked' },
      { year: '1948', location: 'Private Collection, Mysore', description: 'In the collection of a Mysore royal family branch for generations' },
      { year: '2024', location: 'The Dewaart, Bangkok', description: 'Acquired from the Mysore collection with complete documentation' },
    ],
    attributes: [
      { label: 'Material', value: 'Deccan Plateau Granite', icon: 'flame' },
      { label: 'Deity', value: 'Ganesha / Ganapati', icon: 'eye' },
      { label: 'Implements', value: 'Modaka · Lotus · Tusk · Ankusha', icon: 'hand' },
      { label: 'Origin', value: 'Hampi (Vijayanagara), Karnataka', icon: 'mountain' },
      { label: 'Period', value: 'Vijayanagara Empire, c. 1430 CE', icon: 'moon' },
      { label: 'Vehicle', value: 'Mushika (Sacred Rat) — Prosperity', icon: 'lotus' },
    ],
    isAvailable: true,
    isFeatured: false,
  },
]

export function getArtworkById(id: string): Artwork {
  const found = ARTWORKS.find((a) => a.id === id)
  if (!found) throw new Error(`Artwork not found: ${id}`)
  return found
}

export function getArtworksByCountry(code: CountryCode): Artwork[] {
  return ARTWORKS.filter((a) => a.countryCode === code)
}

export function getArtworksByEnergy(energy: EnergyType): Artwork[] {
  return ARTWORKS.filter((a) => a.energy.includes(energy))
}

export function getArtworksByMaterial(category: MaterialCategory): Artwork[] {
  return ARTWORKS.filter((a) => a.materialCategory === category)
}
