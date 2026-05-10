export interface JournalArticle {
  slug: string
  title: string
  subtitle: string
  category: string
  volume: string
  author: string
  readingTime: string
  leadParagraph: string
  pullQuote: string
  sections: { heading: string; body: string }[]
  citations: string[]
  relatedArtworkId?: string
  countryCode?: string
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'shiva-nataraja-cosmic-dance',
    title: 'The Cosmic Dance',
    subtitle: 'Decoding the Infinite in Shiva Nataraja',
    category: 'India · Bronze · Shaivism',
    volume: 'Vol. I · Issue 1',
    author: 'The Dewaart Curatorial Department',
    readingTime: '7 min read',
    leadParagraph: 'Of all the images produced by the Indian mind, none is more complete — more perfectly expressing the Hindu vision of existence — than the bronze Nataraja: Shiva as Lord of the Cosmic Dance.',
    pullQuote: '"The dancing figure represents the five activities of the Infinite: creation, preservation, dissolution, concealment, and grace." — Ananda K. Coomaraswamy',
    sections: [
      {
        heading: 'A Figure Born of Bronze',
        body: 'The Chola period (9th–13th century CE) transformed South Indian bronze casting from a technical craft into a theological art. The panchaloha alloy — five sacred metals representing the five elements — was not chosen arbitrarily. Gold (fire), silver (water), copper (earth), zinc (air), and iron (ether) were combined in precise ratios under the supervision of the temple śilpi, who observed ritual fasts and prayers before touching the wax. The resulting bronze carries within its molecular structure the very cosmology it depicts.',
      },
      {
        heading: 'Reading the Ring of Fire',
        body: 'The tiruvāci — the aureole of flames surrounding the dancing figure — is the prabhāmaṇḍala, the universe in its perpetual cycle of creation and destruction. Each flame is a world arising and passing away. The circle they form is not static; in the mind of the devotee trained to see it, the ring revolves. We are inside this ring. We are, in the Shaiva understanding, the fire itself.',
      },
      {
        heading: 'The Grammar of the Four Arms',
        body: 'Every gesture in Nataraja is a theological statement requiring careful reading. The upper right hand holds the ḍamaru — a small hourglass drum whose sound is the primal sound of creation, the first vibration from which all matter condensed. The upper left holds agni — fire, the power of dissolution. The lower right raises in abhaya mudrā (fearlessness): I will not harm you. The lower left points down, its gesture called gajahasta (elephant trunk), indicating the lifted foot — the foot of liberation, the place of refuge.',
      },
      {
        heading: 'The Dwarf Beneath',
        body: 'Shiva dances upon the prostrate figure of Apasmāra — the demon of ignorance, of forgetfulness. This is the essential teaching: liberation (moksha) is not achieved by destroying ignorance but by transcending it while it remains underfoot. The dwarf is suppressed, not annihilated. Ignorance persists; the dancer rises above it. This is the realism of Shaiva theology: not utopia, but transcendence.',
      },
    ],
    citations: [
      'Coomaraswamy, A.K. "The Dance of Shiva." Sunwise Turn, 1918.',
      'Kramrisch, Stella. "The Art of India." Phaidon, 1965.',
      'Dehejia, Vidya. "The Body Adorned: Dissolving Boundaries Between Sacred and Profane in India\'s Art." Columbia University Press, 2009.',
    ],
    relatedArtworkId: 'shiva-nataraja-chola-bronze',
    countryCode: 'IN',
  },
  {
    slug: 'sukhothai-walking-buddha',
    title: 'The Grace of Sukhothai',
    subtitle: 'How a Thai Kingdom Invented a New Way of Walking',
    category: 'Thailand · Bronze · Theravada',
    volume: 'Vol. I · Issue 2',
    author: 'The Dewaart Curatorial Department',
    readingTime: '5 min read',
    leadParagraph: 'No other Buddhist tradition has given the world the Walking Buddha. While India, Nepal, and Tibet produced seated, standing, or reclining forms, it was the artists of 13th-century Sukhothai who first imagined — and mastered — the divine in mid-stride.',
    pullQuote: '"The Sukhothai artists solved a problem that had defeated sculptors for a thousand years: how to render the immaterial grace of the Enlightened One in physical movement."',
    sections: [
      {
        heading: 'The Problem of Motion in Sacred Art',
        body: 'The earliest Buddhist images avoided depicting the Buddha altogether — a footprint, a throne, a parasol. When figural representation finally emerged in Gandhara and Mathura in the 1st century CE, convention crystallized quickly: the Buddha sat in meditation or stood in rigid frontality. Motion implied desire; stillness implied nirvana. To show the Buddha walking was, theologically, a problem.',
      },
      {
        heading: 'The Sukhothai Solution',
        body: 'The Sukhothai artists resolved this contradiction through radical idealization. The walking Buddha does not walk — not really. The body flows. The right hand raised in abhaya mudrā does not gesture; it emanates. The flame-topped ushnisha does not crown; it rises as the natural form of enlightened consciousness made visible. By pushing the figure toward abstraction — the elongated fingers, the flame ushnisha, the almost liquid treatment of the robe — the sculptors removed the figure from the realm of physical action entirely.',
      },
      {
        heading: 'The Technical Achievement',
        body: 'To cast a full standing figure in bronze is difficult. To cast one in motion — weight shifted, one foot forward, arms asymmetrically placed — is extraordinarily challenging. The Sukhothai bronzesmiths worked in sections, casting the major forms separately and joining them. The result, when successful, has no visible seam. The surface of the finest examples shows a treatment of cloth that, despite being rigid bronze, appears to flutter. This is not accident. It is the product of generations of accumulated knowledge applied to a single theological vision.',
      },
      {
        heading: 'A Style that Defines a People',
        body: 'The Walking Buddha became the defining image of Thai Buddhism — replicated in every temple, every home shrine, every royal installation, across seven centuries. No other Buddhist kingdom took it up with the same conviction. It remains, to this day, unmistakably Thai: a civilization\'s answer to the universal human question of how enlightenment moves through the world.',
      },
    ],
    citations: [
      'Boisselier, Jean. "The Heritage of Thai Sculpture." Asia Society, 1975.',
      'Woodward, Hiram. "The Art and Architecture of Thailand." Brill, 2003.',
      'Shaw, Miranda. "Buddhist Goddesses of India." Princeton University Press, 2006.',
    ],
    relatedArtworkId: 'sukhothai-walking-buddha',
    countryCode: 'TH',
  },
  {
    slug: 'thangka-sacred-mind-map',
    title: 'Thangka',
    subtitle: 'The Sacred Map of the Mind',
    category: 'Bhutan · Textile · Vajrayana',
    volume: 'Vol. I · Issue 3',
    author: 'The Dewaart Curatorial Department',
    readingTime: '6 min read',
    leadParagraph: 'A thangka is not a painting. This is the first thing a lama will tell you. It is a diagram of consciousness — a precise, mathematically governed schema of the enlightened mind projected onto silk and pigment for the purpose of transformation.',
    pullQuote: '"The deity depicted in a thangka is not an external being to be worshipped but an internal state to be achieved. The painting is a mirror — if you know how to look."',
    sections: [
      {
        heading: 'The Sacred Grid',
        body: 'Every thangka begins not with pigment but with geometry. The master artist (lha-bris-pa) draws a precise grid system (thig-tshad) on the prepared silk ground. This grid — governed by canonical texts as exacting as architectural blueprints — determines the proportional relationships of every element: the height of the deity\'s head, the width of the shoulders, the position of the navel, the angle of the gaze. Deviation from these measurements is not stylistic freedom — it is error, producing a form that fails to embody the deity.',
      },
      {
        heading: 'The Mineral Language',
        body: 'The pigments used in traditional Himalayan thangka painting are themselves sacred materials. Lapis lazuli — ground from stone mined in Afghanistan and transported across the Himalayas — produces the distinctive deep blue that represents the sky of dharmakaya consciousness. Vermillion (cinnabar) was traditionally made from mercury sulfide, itself associated with alchemical transformation. Gold, applied as liquid khar chu prepared by the artist, represents wisdom and the indestructible nature of enlightened mind. Each color is a theological statement before a single brushstroke is applied.',
      },
      {
        heading: 'Reading the Fierce Forms',
        body: 'To Western eyes, the wrathful deities of Vajrayana thangkas can appear disturbing: multiple heads, each expressing a different spiritual function; numerous arms holding implements associated with death and destruction; bodies engulfed in flame; postures of aggression and power. The misreading is fundamental. These are not malevolent beings. They are the fierce aspect of compassion — wisdom manifested in a form powerful enough to overcome the obstacles that gentle forms cannot. Mahakala does not destroy enemies; he destroys the ego\'s obstacles to enlightenment.',
      },
      {
        heading: 'The Bhutanese Tradition',
        body: 'The thangka tradition of Bhutan, preserved within the Drukpa Kagyu lineage under the authority of the Je Khenpo, is among the most conservative and technically demanding in the Himalayan world. The relative isolation of Bhutan\'s mountain valleys protected its artistic tradition from the disruptions that altered practice in Tibet and Nepal. A Bhutanese thangka of the 17th or 18th century is thus not merely an art object — it is a living document of a continuous tradition reaching back to the Indian masters of the 11th century.',
      },
    ],
    citations: [
      'Beer, Robert. "The Handbook of Tibetan Buddhist Symbols." Shambhala, 2003.',
      'Rhie, Marylin & Thurman, Robert. "Worlds of Transformation." Tibet House, 1999.',
      'Pal, Pratapaditya. "Art of the Himalayas." Hudson Hills, 1991.',
    ],
    relatedArtworkId: 'bhairava-thangka-drukpa',
    countryCode: 'BT',
  },
  {
    slug: 'sacred-geometry-himalayan',
    title: 'Reading the Lotus',
    subtitle: 'Sacred Geometry Across Five Himalayan Traditions',
    category: 'Cross-Tradition · Sacred Form',
    volume: 'Vol. I · Issue 4',
    author: 'The Dewaart Curatorial Department',
    readingTime: '5 min read',
    leadParagraph: 'Across five cultures, five languages, and fifteen centuries of sacred art production, one symbol appears without interruption: the lotus. Its meaning shifts subtly from tradition to tradition, but its presence is universal. The lotus is the grammar of Himalayan sacred art.',
    pullQuote: '"The lotus — born from mud, ascending through water, blooming in air, offering itself to fire — is the biography of the soul rendered in botanical form."',
    sections: [
      {
        heading: 'The Botanical Theology',
        body: 'The lotus (Nelumbo nucifera) produces its flower above the surface of muddy water without itself being touched by the water or the mud. This physical fact — observed and verified by every culture in the Himalayan world — became the master metaphor for spiritual liberation. The practitioner, like the lotus, arises from the conditions of existence (mud/karma), passes through the medium of experience (water/samsara), and achieves a state of being that is in the world but not of it (the flower/liberation).',
      },
      {
        heading: 'In Bronze',
        body: 'The lotus throne (padmasana) appears beneath virtually every bronze deity in the Indian and Nepali traditions. It is not simply a decorative base — it is a cosmological statement. The deity rests upon liberation. The number of petals carries specific meaning: eight petals represent the eight-fold path; sixteen petals, the sixteen aspects of śūnyatā (emptiness); thirty-two, the major marks of a Buddha. In the finest Chola and Licchavi bronzes, each petal is individually modeled, its inner surface bearing a subtle vein structure — a level of detail visible only to the worshipper who kneels in close proximity to the image.',
      },
      {
        heading: 'In Stone',
        body: 'The stone sculptors of Kathmandu and Karnataka faced a different challenge: how to suggest the delicacy of the lotus in an inherently resistant material. Their solution was restraint. The lotus bases of Newari stone sculpture are reduced to their essential geometry — concave and convex petals in strict alternation — achieving an abstraction that paradoxically communicates the flower\'s nature more completely than any realistic rendering could. The Vijayanagara granite tradition takes this further: the lotus carved in hard Deccan stone carries the tension of the impossible made real.',
      },
      {
        heading: 'The Universal Offering',
        body: 'In every tradition surveyed — Shaiva, Vaishnava, Theravada, Vajrayana, Jain — the act of offering flowers (puja) centers on the lotus. The flower placed before the image is not merely beautiful: it is a symbol of the aspirant\'s own aspiration to transcend the conditions of birth, aging, and death. In the ritual logic of the sacred, the worshipper offers back to the deity what the deity already is. The lotus is, in this sense, the mirror that every tradition holds up to itself.',
      },
    ],
    citations: [
      'Blurton, T. Richard. "Hindu Art." Harvard University Press, 1993.',
      'Huntington, Susan. "The Art of Ancient India." Weatherhill, 1985.',
      'Zwalf, W., ed. "Buddhism: Art and Faith." British Museum, 1985.',
    ],
    countryCode: undefined,
  },
]

export function getArticleBySlug(slug: string): JournalArticle {
  const found = JOURNAL_ARTICLES.find((a) => a.slug === slug)
  if (!found) throw new Error(`Journal article not found: ${slug}`)
  return found
}
